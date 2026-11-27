// Regola unica per dire se Remotion e HyperFrames disegnano lo stesso fotogramma (references/qa.md).
// SSIM ≥ 0,995: stessa struttura. In alternativa PSNR ≥ 45 dB (errore quadratico medio sotto circa 1,4 livelli su 255):
// sui fotogrammi quasi uniformi (fondo nero o pieno) lo SSIM crolla per un solo livello di colore di differenza,
// mentre il PSNR misura l'errore reale. Trovato il 27/11/2026 con cerchio-espansione-impatto--nero (SSIM 0,994, colore
// medio 14/12/5 contro 15/12/5).
export const SOGLIA_SSIM = 0.995, SOGLIA_PSNR = 45;
export const fotogrammaUguale = (x) => (x.ssim ?? 0) >= SOGLIA_SSIM || (x.psnr ?? 0) >= SOGLIA_PSNR;
/** Un caso (confronto.json) è uguale nei due motori se lo sono tutti i suoi fotogrammi. */
export const casoUguale = (c) => c.frames.every((x) => fotogrammaUguale(x));
