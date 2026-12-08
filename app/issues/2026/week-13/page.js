import { week13Css, week13Html } from "../../../content/week13";

export const metadata = {
  "title": "Week 13 | Gotham Gazette: It’s playoff week in Gotham.",
  "description": "The first Chaos playoffs open with two brackets, a $300 championship purse and a $25 Chili’s gift card. Get the quarterfinal picks, waiver board and Week 13 Chaos Index.",
  "alternates": {
    "canonical": "https://www.gothamgazette.fans/issues/2026/week-13"
  },
  "openGraph": {
    "title": "It’s playoff week in Gotham.",
    "description": "The first Chaos playoffs open with two brackets, a $300 championship purse and a $25 Chili’s gift card. Get the quarterfinal picks, waiver board and Week 13 Chaos Index.",
    "url": "https://www.gothamgazette.fans/issues/2026/week-13",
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
      <div dangerouslySetInnerHTML={{ __html: week13Html }} />
    </>
  );
}
