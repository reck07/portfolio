import { useEffect, useRef, useState } from "react";

const REVEAL_DELAY_MS = 3 * 60 * 1000;

function VideoBackground() {
  const videoRef = useRef(null);
  const startRef = useRef(Date.now());
  const [visible, setVisible] = useState(false);

  const tryPlay = useRef(() => {});

  useEffect(() => {
    tryPlay.current = () => {
      const video = videoRef.current;
      if (!video) return;
      const p = video.play();
      if (p && typeof p.then === "function") p.catch(() => {});
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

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
    if (visible) {
      tryPlay.current();
    } else if (videoRef.current) {
      videoRef.current.pause();
    }
  }, [visible]);

  // Mobile browsers block programmatic play() without a user gesture,
  // so retry playback on the first interaction as a fallback.
  useEffect(() => {
    const onInteraction = () => tryPlay.current();
    const events = ["pointerdown", "touchstart", "scroll", "keydown"];
    events.forEach((e) => window.addEventListener(e, onInteraction, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, onInteraction));
  }, []);

  return (
    <div className={`video-bg ${visible ? "video-bg-visible" : ""}`} aria-hidden="true">
      <video
        ref={videoRef}
        className="video-bg-media"
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src="/Video%20Project.mp4" type="video/mp4" />
      </video>
      <div className="video-bg-overlay" />
      <div className="video-bg-grid" />
    </div>
  );
}

export default VideoBackground;