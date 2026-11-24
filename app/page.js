import { week11Css, week11Html } from './content/week11';
export const metadata = {
  "title": "Week 11 | Gotham Gazette: 11 Weeks In, 11 Things I’m Thankful For",
  "description": "Three teams clinch, four join the 2,000-Point Club, and a Wednesday kickoff comes early. The Week 11 Thanksgiving edition covers every Gotham team.",
  "alternates": {
    "canonical": "https://www.gothamgazette.fans/"
  },
  "openGraph": {
    "title": "11 Weeks In, 11 Things I’m Thankful For",
    "url": "https://www.gothamgazette.fans/",
    "type": "article",
    "images": [
      {
        "url": "https://www.gothamgazette.fans/week-11-thanksgiving.webp",
        "width": 1536,
        "height": 1024,
        "alt": "Six Thanksgiving place settings. Three marked with footballs."
      }
    ]
  }
};
export default function Page(){return <><style dangerouslySetInnerHTML={{__html:week11Css}}/><a href="/playoffs" style={{display:"block",background:"#8a1f2d",color:"#fffaf1",fontFamily:"Arial,sans-serif",fontSize:"13px",fontWeight:"bold",padding:"14px 16px",textAlign:"center",letterSpacing:".05em"}}>NEW: THE CHAOS BOWL PLAYOFF LAB · PICK THE WINNERS, WRITE THE BRACKET →</a><div dangerouslySetInnerHTML={{__html:week11Html}}/></>;}
