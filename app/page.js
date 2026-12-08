import { week13Css, week13Html } from "./content/week13";

export const metadata = {
  "title": "Week 13 | Gotham Gazette: It’s playoff week in Gotham.",
  "description": "The first Chaos playoffs open with two brackets, a $300 championship purse and a $25 Chili’s gift card. Get the quarterfinal picks, waiver board and Week 13 Chaos Index.",
  "alternates": {
    "canonical": "https://www.gothamgazette.fans/"
  },
  "openGraph": {
    "title": "It’s playoff week in Gotham.",
    "description": "The first Chaos playoffs open with two brackets, a $300 championship purse and a $25 Chili’s gift card. Get the quarterfinal picks, waiver board and Week 13 Chaos Index.",
    "url": "https://www.gothamgazette.fans/",
    "type": "article",
    "images": [
      {
        "url": "https://www.gothamgazette.fans/week-13-hero.webp",
        "width": 1536,
        "height": 1024,
        "alt": "Two padded stadium seats beside two folding chairs under a leaky umbrella. Fans share a Triple Dipper in the folding-chair section."
      }
    ]
  }
};

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: week13Css }} />
      <a href="/playoffs" style={{display:"block",background:"#8a1f2d",color:"#fffaf1",fontFamily:"Arial,sans-serif",fontSize:"13px",fontWeight:"bold",padding:"14px 16px",textAlign:"center",letterSpacing:".05em"}}>NEW: THE CHAOS BOWL PLAYOFF LAB · PICK THE WINNERS, WRITE THE BRACKET →</a>
      <div dangerouslySetInnerHTML={{ __html: week13Html }} />
    </>
  );
}
