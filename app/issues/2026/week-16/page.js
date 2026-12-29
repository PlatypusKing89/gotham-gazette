import { week16Css, week16Html } from "../../../content/week16";

import Week16Book from '../../../content/Week16Book';

export const metadata = {
  "title": "Week 16 | Gotham Gazette · Two titles. One receiver.",
  "description": "Dave B repeats with a wide receiver spot empty. Replay the kicker decision, compare all 12 finishes with our draft board and see who took the 2026 Chaos Awards.",
  "alternates": {
    "canonical": "https://www.gothamgazette.fans/issues/2026/week-16"
  },
  "openGraph": {
    "title": "Two titles. One receiver.",
    "description": "Dave B repeats with a wide receiver spot empty. Replay the kicker decision, compare all 12 finishes with our draft board and see who took the 2026 Chaos Awards.",
    "type": "article",
    "url": "https://www.gothamgazette.fans/issues/2026/week-16",
    "images": [
      {
        "url": "https://www.gothamgazette.fans/week-16-two-titles.webp",
        "width": 1536,
        "height": 1024,
        "alt": "Two championship trophies and an empty wide receiver locker."
      }
    ]
  }
};

export default function Page() {
  return (<>
    <style dangerouslySetInnerHTML={{ __html: week16Css }} />
    <div dangerouslySetInnerHTML={{ __html: week16Html }} />
    <Week16Book />
  </>);
}
