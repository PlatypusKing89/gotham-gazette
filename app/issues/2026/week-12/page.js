import { week12Css, week12Html } from '../../../content/week12';
import Week12Replay from '../../../content/Week12Replay';
export const metadata = {
  "title": "Week 12 | Gotham Gazette: The Ball Hogs Owe Mariah Carey One",
  "description": "One playoff seat remains. Replay all 12 weeks of standings, meet four new 2,000-Point Club members and follow every path into the regular-season finale.",
  "alternates": {
    "canonical": "https://www.gothamgazette.fans/issues/2026/week-12"
  },
  "openGraph": {
    "title": "The Ball Hogs Owe Mariah Carey One",
    "url": "https://www.gothamgazette.fans/issues/2026/week-12",
    "type": "article",
    "images": [
      {
        "url": "https://www.gothamgazette.fans/week-12-hero.webp",
        "width": 1536,
        "height": 1024,
        "alt": "Football players line up for the last playoff seat."
      }
    ]
  }
};
export default function Page(){return <><style dangerouslySetInnerHTML={{__html:week12Css}}/><div dangerouslySetInnerHTML={{__html:week12Html}}/><Week12Replay/></>;}
