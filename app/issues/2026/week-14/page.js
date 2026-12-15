import { week14Css, week14Html } from "../../../content/week14";

export const metadata = {
  "title": "Week 14 | Gotham Gazette: We gather here today to remember four fantasy football seasons.",
  "description": "The Gotham Gazette’s Week 14 playoff edition: four affectionate season eulogies, quarterfinal results, the Chaos Index, waiver wire and six Week 15 previews.",
  "alternates": {
    "canonical": "https://www.gothamgazette.fans/issues/2026/week-14"
  },
  "openGraph": {
    "title": "We gather here today to remember four fantasy football seasons.",
    "description": "The Gotham Gazette’s Week 14 playoff edition: four affectionate season eulogies, quarterfinal results, the Chaos Index, waiver wire and six Week 15 previews.",
    "url": "https://www.gothamgazette.fans/issues/2026/week-14",
    "type": "article",
    "images": [
      {
        "url": "https://www.gothamgazette.fans/week-14-farewells.webp",
        "width": 1536,
        "height": 1024,
        "alt": "Four fantasy football mascots at an affectionate season-ending retirement party."
      }
    ]
  }
};

export default function Page() {
  return (<>
    <style dangerouslySetInnerHTML={{ __html: week14Css }} />
    <div dangerouslySetInnerHTML={{ __html: week14Html }} />
  </>);
}
