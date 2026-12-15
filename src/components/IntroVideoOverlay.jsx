import { useEffect, useRef, useState } from 'react';

export default function IntroVideoOverlay({ onFinish }) {
  const videoRef = useRef(null);
  const [fadingOut, setFadingOut] = useState(false);

  const dismiss = () => {
    if (fadingOut) return;
    setFadingOut(true);
    setTimeout(() => {
      onFinish();
    }, 450);
  };

  useEffect(() => {
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.play().catch(() => {
        dismiss();
      });
    }
  }, []);

  return (
    <div
      aria-label="Vitality Opening Video"
      className={`fixed inset-0 z-50 h-screen w-screen overflow-hidden bg-black transition-opacity duration-500 ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <video
        ref={videoRef}
        src={`${import.meta.env.BASE_URL}intro.mp4`}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={dismiss}
        onError={dismiss}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
