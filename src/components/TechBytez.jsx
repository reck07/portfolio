import { useState } from "react";

const notes = [
  {
    label: "All notes",
    href: "https://drive.google.com/drive/folders/1kg59HyrH2CBuz7UrDdit4CoGGp4e1OPl",
  },
  {
    label: "Python",
    href: "https://drive.google.com/drive/folders/1kVAnz2RSchP0BlzaIhjZvc-4ehjTH57g",
  },
  {
    label: "SQL",
    href: "https://drive.google.com/drive/folders/1f7xWilzxZxv3I1vSkYzaqK-FLcwnBqrC",
  },
  {
    label: "ML",
    href: "https://drive.google.com/drive/folders/1ciLJ71UooBeXvwcZ5cfMPX02tJlOcoRi",
  },
  {
    label: "Linux",
    href: "https://drive.google.com/drive/folders/1LYIxmvOKuhyjbtIzvJVjtbxdF7RZebfl",
  },
  {
    label: "JavaScript",
    href: "https://drive.google.com/drive/folders/1mFC75-1FRC6jNX6yavyzP4Hr9Mxvl1q3",
  },
  {
    label: "HTML/CSS",
    href: "https://drive.google.com/drive/folders/1PBcF52ESL8JgoMdgZ-mr3iZc0vETOOmM",
  },
  {
    label: "Kickstart",
    href: "https://drive.google.com/drive/folders/1vuLOkPB_Wj7-nwXHbq3j2R5oQ1i6X9vW",
  },
  {
    label: "Excel",
    href: "https://drive.google.com/file/d/1kFKLbnWWhPYZntIcQJAUJveaVEHiHfU3/view",
  },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1igFwVw8R9tCoFKBc0VVhgFpNONvnllRg/view",
  },
];

const TECHBYTEZ_INSTAGRAM = "https://www.instagram.com/techbytez.official/";

function Spark() {
  return (
    <svg className="poster-star" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d="M50 2c4 30 18 44 48 48-30 4-44 18-48 48-4-30-18-44-48-48 30-4 44-18 48-48Z" fill="currentColor" />
    </svg>
  );
}

function TechBytez() {
  const [notesOpen, setNotesOpen] = useState(false);

  return (
    <section id="techbytez" className="section techbytez" aria-labelledby="techbytez-title">
      <div className="container">
        <article className="poster">
          <div className="poster-top">
            <span className="poster-kicker">A community side project</span>
            <span className="poster-top-right">For students, free</span>
          </div>

          <h2 id="techbytez-title" className="poster-title">
            TECH<span>BYTEZ</span>
            <Spark />
          </h2>

          <div className="poster-body">
            <div className="poster-lead-col">
              <p className="poster-lead">Students&rsquo; helping hand.</p>
              <p className="poster-note">
                Theory is not enough. Students need practical skills and guidance — so TechBytez
                shares coding tips, resume and portfolio help, starter project ideas and free notes.
              </p>
              <div className="poster-actions">
                <button
                  type="button"
                  className="pill pill-lime"
                  aria-expanded={notesOpen}
                  aria-controls="techbytez-notes"
                  onClick={() => setNotesOpen((value) => !value)}
                >
                  {notesOpen ? "Hide free notes" : "Get free notes"}{" "}
                  <span aria-hidden="true">{notesOpen ? "↑" : "↓"}</span>
                </button>
                <a
                  className="pill pill-outline-cream"
                  href={TECHBYTEZ_INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow on Instagram <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <ol className="poster-facts">
              <li>
                <span className="poster-num" aria-hidden="true">
                  01
                </span>
                <div>
                  <h3>Problem</h3>
                  <p>Students learn theory but often lack practical skills and guidance.</p>
                </div>
              </li>
              <li>
                <span className="poster-num" aria-hidden="true">
                  02
                </span>
                <div>
                  <h3>What</h3>
                  <p>An Instagram community with short guides and free notes.</p>
                </div>
              </li>
              <li>
                <span className="poster-num" aria-hidden="true">
                  03
                </span>
                <div>
                  <h3>How</h3>
                  <p>Coding tips, resume and portfolio help, starter project ideas.</p>
                </div>
              </li>
            </ol>
          </div>

          <p className="poster-foot">
            <span>Coding tips</span>
            <span>Resume help</span>
            <span>Starter projects</span>
            <span>Free notes</span>
          </p>
        </article>

        {notesOpen && (
          <div className="tb-notes" id="techbytez-notes">
            <div className="tb-notes-head">
              <h3>Free notes</h3>
              <span>Google Drive · free to use</span>
            </div>
            <ul className="tb-notes-list">
              {notes.map((note) => (
                <li key={note.label}>
                  <a
                    className="tb-note"
                    href={note.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${note.label} notes on Google Drive (opens in a new tab)`}
                  >
                    <span>{note.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default TechBytez;
