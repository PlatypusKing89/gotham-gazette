import { week12Css, week12Html } from './content/week12';
import Week12Replay from './content/Week12Replay';
export const metadata = {
  "title": "Week 12 | Gotham Gazette: The Ball Hogs Owe Mariah Carey One",
  "description": "One playoff seat remains. Replay all 12 weeks of standings, meet four new 2,000-Point Club members and follow every path into the regular-season finale.",
  "alternates": {
    "canonical": "https://www.gothamgazette.fans/"
  },
  "openGraph": {
    "title": "The Ball Hogs Owe Mariah Carey One",
    "url": "https://www.gothamgazette.fans/",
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
export default function Page(){return <><style dangerouslySetInnerHTML={{__html:week12Css}}/><a href="/playoffs" style={{display:"block",background:"#8a1f2d",color:"#fffaf1",fontFamily:"Arial,sans-serif",fontSize:"13px",fontWeight:"bold",padding:"14px 16px",textAlign:"center",letterSpacing:".05em"}}>NEW: THE CHAOS BOWL PLAYOFF LAB · PICK THE WINNERS, WRITE THE BRACKET →</a><div dangerouslySetInnerHTML={{__html:week12Html}}/><Week12Replay/></>;}
