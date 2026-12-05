/** Drop files into public/v2/… — paths update automatically on reload. */
const B = `${import.meta.env.BASE_URL}v2/`;
const H = `${import.meta.env.BASE_URL}v2/home/`;
/** Still screenshot of the 2.7.0 app (see SPEC §4.1b): 1000w + 2000w JPEGs, 16:9. */
// eslint-disable-next-line no-unused-vars -- used when M2–M4 screenshots arrive
const shot = (name) => ({
  img: `${H}${name}-1000.jpg`,
  srcSet: `${H}${name}-1000.jpg 1000w, ${H}${name}-2000.jpg 2000w`,
  width: 2000,
  height: 1125,
});

export const V2_ASSETS = {
  heroDemo: `${import.meta.env.BASE_URL}demo/Light_prod_demo_june_2026.mp4`,
  heroDemoRaw: `${import.meta.env.BASE_URL}demo/Demo_hero_June2026_New.mp4_OG.mp4`,

  useCases: {
    clientHandoff: `${B}use-cases/Client handoff.mp4`,
    productWalkthrough: `${B}use-cases/Product walkthrough.mp4`,
    bugSupportRepro: `${B}use-cases/Bug or support repro.mp4`,
  },

  privacy: {
    localFlow: `${B}privacy/local-flow.svg`,
  },

  /** Homepage redesign (SPEC §4.2). Videos are placeholders re-encoded from older footage (PRD R4/R6). */
  home: {
    tabs: {
      record: { src: `${H}tab-record.mp4`, poster: `${H}tab-record.jpg` }, // → shot('tab-record-shot') when M3 arrives
      zoom: { src: `${H}tab-zoom.mp4`, poster: `${H}tab-zoom.jpg` }, // PLACEHOLDER – re-encode from M1; always a video
      edit: { src: `${H}tab-edit.mp4`, poster: `${H}tab-edit.jpg` }, // → shot('tab-edit-shot') when M2 arrives
      export: null, // → shot('tab-export-shot') when M4 arrives; null = ExportAnimation
    },
    useCases: {
      clientHandoff: { src: `${H}use-client-handoff.mp4`, poster: `${H}use-client-handoff.jpg` },
      productWalkthrough: { src: `${H}use-product-walkthrough.mp4`, poster: `${H}use-product-walkthrough.jpg` },
      bugSupportRepro: { src: `${H}use-bug-repro.mp4`, poster: `${H}use-bug-repro.jpg` },
    },
  },
};
