import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import splashVideo from "../../assets/videos/splash.mp4";

const SPLASH_SEEN_KEY = "gnoviSplashSeen";

const SplashScreen = () => {
  const [visible, setVisible] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("skipSplash") !== "1" && sessionStorage.getItem(SPLASH_SEEN_KEY) !== "true";
  });
  const [muted, setMuted] = useState(true);
  const splashRef = useRef(null);
  const videoRef = useRef(null);
  const closingRef = useRef(false);

  const closeSplash = useCallback(() => {
    if (closingRef.current || !splashRef.current) {
      return;
    }

    closingRef.current = true;
    videoRef.current?.pause();
    gsap.to(splashRef.current, {
      yPercent: -100,
      duration: 1,
      ease: "power3.inOut",
      onComplete: () => setVisible(false),
    });
  }, []);

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    sessionStorage.setItem(SPLASH_SEEN_KEY, "true");

    if (!closingRef.current) {
      videoRef.current?.play().catch(() => {});
    }

    return undefined;
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div className="splash-screen" ref={splashRef}>
      <video
        className="splash-video"
        ref={videoRef}
        src={splashVideo}
        autoPlay
        muted={muted}
        playsInline
        preload="auto"
        aria-label="Gnovi Cafe intro video"
        onEnded={closeSplash}
      />
      <button className="splash-audio" onClick={() => setMuted((value) => !value)} type="button">
        {muted ? "Unmute" : "Mute"}
      </button>
      <button className="splash-skip" onClick={closeSplash} type="button">
        Skip
      </button>
    </div>
  );
};

export default SplashScreen;
