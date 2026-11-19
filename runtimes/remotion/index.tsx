// Punto d'ingresso Remotion della libreria. Registra in automatico:
//  - una composizione per ogni library/techniques/<slug>/motion-spec.json   (id: <slug>)
//  - una per ogni library/techniques/<slug>/tests/<nome>.params.json        (id: <slug>--<nome>)
//  - una per ogni recipes/<id>.recipe.json                                  (id: recipe--<slug>)
// Uso dalla radice del workspace (dove c'è node_modules):
//   npx remotion still motion-knowledge/runtimes/remotion/index.tsx masked-text-reveal out.png --frame=15
//   npx remotion studio motion-knowledge/runtimes/remotion/index.tsx
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {MotionSpecComposition, RecipeComposition} from './MotionSpecComposition';
import {risolviSpec} from '../shared/motionspec.mjs';

declare const require: any;
const ctxSpec = require.context('../../library/techniques', true, /motion-spec\.json$/);
const ctxParams = require.context('../../library/techniques', true, /tests\/[^/]+\.params\.json$/);
const ctxRicette = require.context('../../recipes', false, /\.recipe\.json$/);

const specs: Record<string, any> = {};
for (const k of ctxSpec.keys()) { const s = ctxSpec(k); specs[s.slug] = s; }

const voci: {id: string; spec: any; params: any}[] = [];
for (const s of Object.values(specs)) voci.push({id: s.slug, spec: s, params: {}});
for (const k of ctxParams.keys()) {
  const [, slug, nome] = k.match(/^\.\/([^/]+)\/tests\/([^/]+)\.params\.json$/) || [];
  if (slug && specs[slug]) voci.push({id: `${slug}--${nome}`, spec: specs[slug], params: ctxParams(k)});
}

const Root: React.FC = () => (
  <>
    {voci.map(({id, spec, params}) => {
      const R = risolviSpec(spec, params);
      return (
        <Composition key={id} id={id} component={MotionSpecComposition as any} defaultProps={{spec, params}}
          durationInFrames={R.durata} fps={R.fps} width={R.larghezza} height={R.altezza} />
      );
    })}
    {ctxRicette.keys().map((k: string) => {
      const r = ctxRicette(k);
      return (
        <Composition key={r.slug} id={`recipe--${r.slug}`} component={RecipeComposition as any} defaultProps={{ricetta: r, specs}}
          durationInFrames={r.durationInFrames} fps={r.canvas.fps} width={r.canvas.width} height={r.canvas.height} />
      );
    })}
  </>
);

registerRoot(Root);
