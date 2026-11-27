// Adapter Remotion: disegna una MotionSpec risolta campionando il motore condiviso a ogni fotogramma.
// Deterministico: dipende solo da useCurrentFrame() e dai parametri (nessun tempo reale, nessun Math.random).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {risolviSpec, statoElemento, statoInCss, stileBase, primitiveFiltro, statoFiltro, testoCampionato} from '../shared/motionspec.mjs';

type Spec = any;
type Risolta = ReturnType<typeof risolviSpec>;

/** Disegna l'albero di elementi di una spec risolta al fotogramma locale `f`. */
export const AlberoSpec: React.FC<{R: Risolta; f: number}> = ({R, f}) => {
  const figliDi = (id: string | undefined) => R.elementi.filter((e: any) => e.parent === id);
  const disegna = (el: any): React.ReactNode => {
    const stile = {...stileBase(el)} as React.CSSProperties;
    if (el.type === 'filter') {
      // filtro SVG invisibile: gli altri elementi lo usano con style.filter = url(#id)
      return (
        <svg key={el.id} width={0} height={0} style={{position: 'absolute'}}>
          <filter id={el.id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            {(primitiveFiltro(el.attributi.tipo, {...el.attributi, ...statoFiltro(R, el.id, f)}) as any[]).map(([nome, a, figli]: [string, any, any[]?], i: number) =>
              React.createElement(nome, {key: i, ...a}, ...(figli || []).map(([n2, a2]: [string, any], j: number) => React.createElement(n2, {key: j, ...a2}))))}
          </filter>
        </svg>
      );
    }
    if (el.type === 'svg') {
      const {viewBox, ...altri} = el.attributi;
      return (
        <svg key={el.id} viewBox={viewBox} {...altri} style={{...stile, ...statoInCss(statoElemento(R, el.id, f))}}>
          {figliDi(el.id).map(disegna)}
        </svg>
      );
    }
    if (el.type === 'svg-text') {
      // testo SVG; con attrs.percorso il testo scorre lungo quel tracciato (<textPath>, startOffset in %)
      const {percorso, ...attr} = el.attributi || {};
      const stT = statoElemento(R, el.id, f) as Record<string, any>;
      return (
        <g key={el.id}>
          {percorso ? <defs><path id={`${el.id}-percorso`} d={percorso} /></defs> : null}
          <text {...attr} style={{...stile, ...statoInCss(stT)} as React.CSSProperties}>
            {percorso ? <textPath href={`#${el.id}-percorso`} startOffset={`${stT.startOffset ? stT.startOffset.valore : 0}%`}>{el.testo}</textPath> : el.testo}
          </text>
        </g>
      );
    }
    if (el.type === 'path') {
      // pathLength=1: le proprietà trim lavorano in frazioni della lunghezza del tracciato
      const stP = statoElemento(R, el.id, f) as Record<string, any>;
      return <path key={el.id} pathLength={1} {...el.attributi} {...(stP.d ? {d: stP.d.valore} : {})} style={{...stile, ...statoInCss(stP)} as React.CSSProperties} />;
    }
    if (el.type === 'repeater') {
      // N copie sovrapposte (ordine del documento: l'ultima copia sta sopra); ogni copia riceve lo stato della traccia con il suo indice
      return (
        <div key={el.id} style={stile}>
          {el.figli.map((_: string, i: number) => (
            <div key={i} style={{position: 'absolute', inset: 0, margin: 'auto', ...el.stileFiglio, ...statoInCss(statoElemento(R, el.id, f, i))} as React.CSSProperties}>{el.testo}</div>
          ))}
        </div>
      );
    }
    if (el.type === 'text-split') {
      return (
        <div key={el.id} style={{...stile, display: 'inline-flex'}}>
          {el.figli.map((c: string, i: number) => (
            <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', ...statoInCss(statoElemento(R, el.id, f, i))}}>{c}</span>
          ))}
        </div>
      );
    }
    const st = statoElemento(R, el.id, f) as Record<string, any>;
    const anim = statoInCss(st);
    const fmt = (st.counter || st.chars)?.formato;
    return (
      <div key={el.id} style={{...stile, ...anim}}>
        {testoCampionato(el, st, fmt)}
        {figliDi(el.id).map(disegna)}
      </div>
    );
  };
  return <>{figliDi(undefined).map(disegna)}</>;
};

/** Composizione per una singola tecnica: props = {spec, params}. */
export const MotionSpecComposition: React.FC<{spec: Spec; params?: Record<string, unknown>}> = ({spec, params = {}}) => {
  const f = useCurrentFrame();
  const R = React.useMemo(() => risolviSpec(spec, params), [spec, params]);
  return (
    <AbsoluteFill>
      <AlberoSpec R={R} f={f} />
    </AbsoluteFill>
  );
};

/**
 * Composizione per una Motion Recipe. Ogni livello è un elemento persistente; i suoi segmenti
 * (stessa tecnica, fasi diverse) si susseguono sulla timeline senza sovrapporsi.
 */
export const RecipeComposition: React.FC<{ricetta: any; specs: Record<string, Spec>}> = ({ricetta, specs}) => {
  const f = useCurrentFrame();
  const livelli = React.useMemo(
    () => ricetta.layers.map((l: any) => ({
      ...l,
      segmenti: l.segments.map((s: any) => ({...s, R: risolviSpec(specs[s.technique], s.params || {})})),
    })),
    [ricetta, specs],
  );
  return (
    <AbsoluteFill style={{background: ricetta.background}}>
      {livelli.map((l: any) => {
        // segmento attivo: l'ultimo iniziato; prima del primo, il primo al fotogramma 0 (stato iniziale)
        const attivi = l.segmenti.filter((s: any) => s.start <= f);
        const seg = attivi.length ? attivi[attivi.length - 1] : l.segmenti[0];
        const locale = Math.max(0, f - seg.start);
        return (
          <AbsoluteFill key={l.id} style={{transform: `translateY(${l.offsetY || 0}px)`}}>
            <AlberoSpec R={seg.R} f={locale} />
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
