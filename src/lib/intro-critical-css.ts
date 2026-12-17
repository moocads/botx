export const INTRO_CRITICAL_CSS = `
  .botx-intro {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: none;
    place-items: center;
    overflow: hidden;
    background: #ffffff;
  }

  @media (scripting: enabled) {
    .botx-intro { display: grid; }
  }

  @media (prefers-reduced-motion: reduce) {
    .botx-intro__wordmark { clip-path: none !important; }
    .botx-intro__slogan, .botx-intro__caret { display: none; }
  }

  .botx-intro__content {
    width: 100%;
    padding: 24px;
  }

  .botx-intro__logo {
    position: relative;
    width: min(56vw, 360px);
    margin: 0 auto;
    aspect-ratio: 4339.68 / 1743.05;
  }

  .botx-intro__logo-layer {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .botx-intro__caret {
    position: absolute;
    width: 2px;
    transform: translateX(-1px);
    background: #0035d9;
  }

  .botx-intro__caret--wordmark {
    top: 14%;
    height: 56%;
  }

  .botx-intro__caret--slogan {
    top: 81%;
    height: 7%;
  }

  html.intro-active {
    overflow: hidden;
  }

`;
