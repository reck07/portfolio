import { useRef, useState } from "react";
import { RESUME_URL } from "../data";

function Hero() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Photo is the default. Tap: video plays inside the same arch.
  // Tap again, or let it finish: the photo returns.
  const handleTap = () => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    if (playing) {
      video.pause();
      setPlaying(false);
      return;
    }

    setPlaying(true);
    try {
      video.currentTime = 0;
    } catch {
      // Ignore — the video simply starts from wherever it is.
    }
    const attempt = video.play();
    if (attempt && typeof attempt.then === "function") {
      attempt.catch(() => setPlaying(false));
    }
  };

  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner container">
        <div className="hero-top">
          <h1 id="hero-title" className="hero-name">
            HASEEB
          </h1>

          <div className="hero-stage">
            <p className="hero-left">
              <span className="hero-role">Data Analyst</span>
              <span className="hero-pipe" aria-hidden="true">|</span>
              <span className="hero-spec">SQL, Excel, Power BI, Python</span>
              <span className="hero-side">
                Reporting automation &amp; analytics — app building on the side.
              </span>
            </p>

            <button
              type="button"
              className={`hero-arch ${playing ? "is-playing" : ""}`}
              onClick={handleTap}
              aria-label={playing ? "Stop the video and show the photo" : "Play video inside the photo"}
              aria-pressed={playing}
            >
              <span className="hero-arch-frame">
                <img
                  className="hero-photo"
                  src="/1764517391554.jpg"
                  alt="MD Abdul Haseeb Sagri"
                  width="864"
                  height="1216"
                  fetchpriority="high"
                  draggable="false"
                />
                {!videoFailed && (
                  <video
                    ref={videoRef}
                    className={`hero-video ${playing ? "is-active" : ""}`}
                    muted
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    aria-hidden={!playing}
                    tabIndex={-1}
                    onEnded={() => setPlaying(false)}
                    onError={() => {
                      setVideoFailed(true);
                      setPlaying(false);
                    }}
                  >
                    <source
                      src="/hero-video.mp4"
                      type="video/mp4"
                      onError={() => {
                        setVideoFailed(true);
                        setPlaying(false);
                      }}
                    />
                  </video>
                )}
                <span className="hero-return" aria-hidden="true">
                  Tap to go back to photo
                </span>
              </span>

              <span className="hero-sticker" aria-hidden="true">
                <span>Tap me</span>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 6c6 .6 10 4.6 11.5 12" />
                  <path d="m12 14 4.5 4 3.4-5.2" />
                </svg>
              </span>
            </button>

            <div className="hero-right">
              <a className="pill pill-lime hero-btn" href="#work">
                See work <span aria-hidden="true">↓</span>
              </a>
              <a className="pill pill-outline-cream hero-btn" href={RESUME_URL} download>
                Resume <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-meta">
          <span>Analyst at eClerx · Open to Data Analyst roles</span>
          <span>New Panvel, Mumbai · Open to remote &amp; relocation</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
