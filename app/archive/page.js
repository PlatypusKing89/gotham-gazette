import ReadingHistory from "../content/ReadingHistory";
import { issuesBySeason } from "../data/issues";

export const metadata = {
  title: "Archive | Gotham Gazette",
  description: "Browse every issue of the Gotham Gazette, the newspaper of record for Gotham City Fantasy Sports.",
  alternates: { canonical: "https://www.gothamgazette.fans/archive" },
};

const css = `
 :root {
  --paper:#f5f0e5; --ink:#171717; --muted:#625c52; --line:#c9c1b2; --accent:#811e2d;
  --serif:Georgia,"Times New Roman",serif;
}
*{box-sizing:border-box}
body{margin:0;background:#d8d3ca;color:var(--ink);font:1rem/1.5 Arial,Helvetica,sans-serif}
a{color:inherit}
a:hover,summary:hover{color:var(--accent)}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.skip{position:absolute;left:-9999px;top:0;background:white;padding:10px 14px;z-index:10}
.skip:focus{left:12px;top:12px}
.page{width:min(68rem,100%);margin:auto;background:var(--paper);min-height:100vh;box-shadow:0 0 35px #0002;overflow-wrap:anywhere}
.top,footer{display:flex;align-items:center;justify-content:space-between;gap:1rem;background:var(--ink);color:var(--paper);padding-inline:clamp(1rem,4vw,3rem)}
.top{font-size:.75rem;letter-spacing:.07em;text-transform:uppercase}
.top a{display:flex;align-items:center;min-height:44px;flex:none;font-weight:700;text-underline-offset:4px}
.top a:hover,.top a:focus-visible,footer a:hover,footer a:focus-visible{color:white;outline-color:white}
header,main{margin-inline:clamp(1rem,4vw,3rem)}
.mast{padding:.38em 0 .26em;text-align:center;font:900 clamp(1.95rem,9.2vw,5.5rem)/1 var(--serif);text-transform:uppercase;letter-spacing:-.055em;border-bottom:6px double}
.intro{display:flex;flex-wrap:wrap;gap:.2rem 1.25rem;align-items:baseline;justify-content:space-between;margin:1.5rem 0}
h1,h2,h3,p{margin:0}
h1{font:900 clamp(2rem,5vw,3.25rem)/1.04 var(--serif);letter-spacing:-.04em}
h1 span{font:italic .55em var(--serif);color:var(--accent);letter-spacing:0}
.intro p{font:italic 1.125rem/1.4 var(--serif);color:var(--muted)}
.season{margin-bottom:2.5rem}
.season-head{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:.5rem;border-bottom:3px solid;padding-bottom:.45rem}
h2,.label{font:bold .875rem/1.4 Arial,Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase}
.season-head span,time{color:var(--muted);font-size:.875rem}
.issue{display:grid;grid-template-columns:10rem minmax(0,1fr) 6rem;gap:0 1rem;align-items:center;padding:1.1rem 0;border-bottom:1px solid var(--line)}
.label{display:block;color:var(--accent)}
h3{font:700 clamp(1.25rem,2.4vw,1.625rem)/1.13 var(--serif);letter-spacing:-.02em}
h3 a{display:flex;align-items:center;min-height:44px;padding-block:.25rem;text-decoration-thickness:1px;text-decoration-color:#a99f90;text-underline-offset:.16em}
h3 a:hover{text-decoration-color:currentColor}
details{display:contents}
details::details-content{grid-column:2/-1}
summary{cursor:pointer;color:var(--accent);font-size:.9375rem;font-weight:bold;min-height:44px;line-height:1.5;padding:.68rem 0;justify-self:end}
details p{grid-column:2/-1;max-width:66ch;margin:.6rem 0 .35rem;color:#403d38}
details p strong{display:block;font-size:.875rem;margin-bottom:.25rem}
footer{padding-block:1.25rem;font-size:.875rem;flex-wrap:wrap}
footer a{display:flex;align-items:center;min-height:44px}
@media(max-width:46rem){
  .intro{margin:1rem 0}
  .issue{grid-template-columns:minmax(0,1fr) auto;gap:0 .6rem;padding:.45rem 0 1rem}
  .meta{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .7rem}
  .label,time{font-size:.8125rem}
  summary{grid-area:1/2}
  details::details-content{grid-column:1/-1}
  h3,details p{grid-column:1/-1}
  h3{grid-row:2}
}
`;

export default function ArchivePage() {
  const seasons = Object.keys(issuesBySeason).sort((a, b) => Number(b) - Number(a));
  const total = seasons.reduce((sum, season) => sum + issuesBySeason[season].length, 0);

  return (
    <>
      <ReadingHistory />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <a className="skip" href="#archive-main">Skip to archive</a>
      <div className="page">
        <nav className="top" aria-label="Gazette">
          <span>Gotham City Fantasy Sports</span><a href="/">Latest issue</a>
        </nav>
        <header><div className="mast">Gotham Gazette</div></header>
        <main id="archive-main">
          <section className="intro" aria-labelledby="archive-title">
            <h1 id="archive-title">The Morgue <span> / Archive</span></h1>
            <p>Every issue. Every bad prediction.</p>
          </section>

          {seasons.map((season) => (
            <section className="season" key={season} aria-labelledby={`season-${season}`}>
              <div className="season-head">
                <h2 id={`season-${season}`}>{season} Season</h2>
                <span>{issuesBySeason[season].length} edition{issuesBySeason[season].length === 1 ? "" : "s"}</span>
              </div>
              <div className="editions">
                {issuesBySeason[season].map((issue) => (
                  <article className="issue" key={issue.href}>
                    <div className="meta">
                      <span className="label">{issue.issueLabel}</span>
                      <time dateTime={issue.date}>{issue.displayDate}</time>
                    </div>
                    <h3><a href={issue.href}>{issue.title}</a></h3>
                    <details>
                      <summary aria-label={`Preview ${issue.issueLabel}, ${season}`}>Preview</summary>
                      <p><strong>{issue.volume} · {issue.type}</strong>{issue.description}</p>
                    </details>
                  </article>
                ))}
              </div>
            </section>
          ))}

          {total === 0 && <div className="empty">The archive is currently empty. This would be more concerning if the league were older.</div>}
        </main>
        <footer>
          <a href="#archive-main">Back to archive</a>
          <div>Independent, noncommercial league publication<br/>Managers identified by first name or league nickname only</div>
        </footer>
      </div>
    </>
  );
}

