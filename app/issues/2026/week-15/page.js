import { week15Css, week15Html } from "../../../content/week15";

export const metadata = {
  "title": "Week 15 | Gotham Gazette · They played everybody but each other.",
  "description": "Dan and defending champion Dave B finally meet. Watch First Meeting, scout both rosters, follow the brackets and see who’s playing for a Chili’s gift card.",
  "alternates": {
    "canonical": "https://www.gothamgazette.fans/issues/2026/week-15"
  },
  "openGraph": {
    "title": "They played everybody but each other.",
    "description": "Dan and defending champion Dave B finally meet. Watch First Meeting, scout both rosters, follow the brackets and see who’s playing for a Chili’s gift card.",
    "type": "article",
    "url": "https://www.gothamgazette.fans/issues/2026/week-15",
    "images": [
      {
        "url": "https://www.gothamgazette.fans/week-15-first-meeting.webp",
        "width": 1659,
        "height": 948,
        "alt": "Helmets bearing the third and fifth seeds face off at midfield."
      }
    ]
  }
};

export default function Page() {
  return (<>
    <style dangerouslySetInnerHTML={{ __html: week15Css }} />
    <div dangerouslySetInnerHTML={{ __html: week15Html }} />
  </>);
}
