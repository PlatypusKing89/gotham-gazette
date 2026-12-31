// Applied after the original newspaper styles, on both permanent and latest routes.
export const readerCss = `
html { scroll-behavior: auto }
.gg16 { overflow-wrap: anywhere }
.gg16 .survey-strip { text-align: center; background: var(--accent); color: var(--white) }
.gg16 .survey-strip a {
  display: block; padding: 12px 14px; min-height: 44px;
  font: 700 1rem/1.35 var(--sans); text-decoration: none;
}
.survey-strip small { font-weight: 400; margin-left: 16px }
.gg16 .survey-strip a:hover, .gg16 .survey-strip a:focus-visible {
  color: var(--white); text-decoration: underline; outline-color: white; outline-offset: -5px;
}
.gg16 .survey-strip a:active { background: var(--ink) }
.gg16 header { padding-top: 16px }
.gg16 .masthead { font-size: min(8vw, 92px); padding-bottom: 10px }
.gg16 .issuebar { padding-block: 7px }
.gg16 nav.reader-nav {
  display: flex; justify-content: space-between; gap: 0 8px; padding: 0 34px;
  font: 700 .9375rem/1.25 var(--sans);
}
.gg16 nav.reader-nav a { display: flex; align-items: center; min-height: 44px; padding-block: 5px }
.reader-nav a:first-child { color: var(--accent) }
.gg16 .opener { padding-block: 16px 22px }
.gg16 h1 { font-size: min(7.2vw, 86px); margin: 9px 0 18px }
.gg16 .opengrid {
  grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; gap: 14px 4%;
  align-items: center; align-content: center;
}
.cover-art { grid-column: 1; grid-row: 1 / 3; width: 100%; max-width: 510px; justify-self: center }
.gg16 .champ { grid-column: 2; display: block; align-self: end }
.gg16 .cover-deck { align-self: start; font: 700 clamp(1.25rem,2.2vw,2rem)/1.19 var(--display); letter-spacing: -.025em }
.gg16 .cover-deck em, .gg16 .cover-deck strong { color: var(--accent) }
.reader-index, .story-end {
  display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0 12px; align-items: center;
  padding-block: 6px; border-bottom: 2px solid var(--ink);
}
.gg16 .reader-index h2 { font-size: clamp(1.5rem,3vw,2.25rem); margin: 6px 0 }
.reader-index button, .story-end button, .gg16 .story-end a {
  border: none; background: transparent; padding: 0; cursor: pointer; color: var(--accent);
  font: 700 .9375rem/1.3 var(--sans); text-decoration: underline; text-underline-offset: 4px;
  display: inline-flex; min-height: 44px; align-items: center;
}
.gg16 :is(button, select, summary, .reader-index):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px }
.gg16 :is(button,summary):active { background: var(--panel) }
.gg16 :is(.reader-index,.story-end) :is(button,a):hover { color: var(--ink) }
.gg16 footer a:focus-visible { outline-color: white }
.gg16 .jsbtn, .gg16 .booktools select, .gg16 .choices select { min-height: 44px }
.issue-story { border-bottom: 1px solid var(--line) }
.issue-story > summary {
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding: 15px 4px; scroll-margin-top: 8px;
}
.issue-story > summary > span { display: grid; grid-template-columns: minmax(220px, 32%) 1fr; flex: 1; align-items: center; gap: 4px 20px }
.issue-story > summary b { font: 700 1.45rem/1.15 var(--display); letter-spacing: -.025em }
.issue-story > summary small { color: var(--muted); font: 400 1rem/1.35 var(--sans) }
.issue-story > summary::after { color: var(--accent); font-weight: bold }
.issue-story > summary:hover, .issue-story[open] > summary { color: var(--accent); background: var(--panel) }
.issue-story[open] > summary { border-bottom: 1px solid var(--line) }
.gg16 .issue-story > section:not(.ceremony) { border-bottom: none }
.story-end { border-top: 1px solid var(--line); border-bottom: none }
.lead-columns { display: grid; grid-template-columns: 1.6fr 1fr; gap: 24px; align-items: center }
.lead-columns .leadtext { padding-top: 0 }
.draft-quote { padding: 16px; border-left: 4px solid var(--accent); background: var(--panel); font: italic 700 1.3rem/1.25 var(--display) }
.draft-quote strong { display: block; margin-bottom: 6px; font: 700 1rem/1.2 var(--cond); text-transform: uppercase; color: var(--accent) }
@media (min-width: 801px) and (max-height: 920px) {
  .gg16 .masthead { font-size: min(8vw, 80px); padding-bottom: 7px }
  .gg16 .opener { padding-block: 10px 14px }
  .gg16 h1 { font-size: min(7.2vw, 74px); margin: 6px 0 12px }
  .gg16 .cover-art { max-width: 444px }
}
@media (max-width: 800px) {
  .gg16 .opengrid { grid-template-columns: 37% 1fr; gap: 14px 16px }
  .gg16 .champ { grid-column: 1 / -1; grid-row: 1 }
  .cover-art { grid-row: 2 }
  .gg16 .cover-deck { align-self: center; font-size: clamp(1rem,4.5vw,1.5rem) }
  .issue-story > summary > span, .lead-columns { grid-template-columns: 1fr }
  .issue-story > summary b { font-size: 1.25rem }
  .issue-story > summary small { font-size: .9375rem }
}
@media (max-width: 640px) {
  .gg16 .survey-strip a { padding: 7px 12px }
  .survey-strip small { display: block; margin: 2px 0 0 }
  .gg16 .masthead { white-space: normal; font-size: 9.65vw }
  .gg16 .tagline { display: none }
  .gg16 nav.reader-nav { padding: 0 16px; font-size: .875rem }
  .gg16 .opener { padding: 12px 0 16px }
  .gg16 h1 { font-size: clamp(2rem,10.5vw,3.25rem); margin: 8px 0 14px }
  .gg16 .opengrid { gap: 12px }
  .reader-index button { font-size: .875rem }
  .gg16 .sources summary { font-size: 1.125rem }
}
@media print {
  .gg16 .reader-index, .gg16 .story-end, .gg16 .survey-strip, .gg16 .issue-story > summary { display: none }
}
`;
