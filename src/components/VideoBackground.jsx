import { useEffect, useRef, useState } from "react";

const REVEAL_DELAY_MS = 3 * 60 * 1000;

function VideoBackground() {
  const videoRef = useRef(null);
  const startRef = useRef(Date.now());
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const reveal = () => setVisible(true);
    const timer = setTimeout(reveal, REVEAL_DELAY_MS);

    const onVisibility = () => {
      if (document.visibilityState === "visible" && Date.now() - startRef.current >= REVEAL_DELAY_MS) {
        reveal();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible) {
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
    }
  }, [visible]);

  return (
    <div className={`video-bg ${visible ? "video-bg-visible" : ""}`} aria-hidden="true">
      <video
        ref={videoRef}
        className="video-bg-media"
        muted
        loop
        playsInline
        preload="none"
      >
        <source src="/Video%20Project.mp4" type="video/mp4" />
      </video>
      <div className="video-bg-overlay" />
      <div className="video-bg-grid" />
    </div>
  );
}

export default VideoBackground;