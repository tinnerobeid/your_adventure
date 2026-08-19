import { useEffect, useRef, useState } from "react";

// NOTE: these are raw phone/drone exports (some 10-30MB). At most two of them
// are ever mounted at once (current + the one silently preloading next), but
// for real production these should be compressed (e.g. to short, sub-3MB
// .mp4/.webm loops) before launch.
const slides = [
  { type: "video", src: "/images/IMG_8993.MP4" },
  { type: "image", src: "/images/IMG_8998.PNG", alt: "Chemka Hot Springs from above" },
  { type: "video", src: "/images/IMG_6581.MP4" },
  { type: "video", src: "/images/IMG_8996.MP4" },
  { type: "video", src: "/images/IMG_6570.MOV" },
];

const SLIDE_DURATION = 6000;
const MAX_PRELOAD_WAIT = 4000;

export default function HeroSlideshow() {
  // layers[0] / layers[1] each hold a slide index; activeLayer says which one is visible.
  const [layers, setLayers] = useState([0, 1 % slides.length]);
  const [activeLayer, setActiveLayer] = useState(0);
  const nextUpRef = useRef(2 % slides.length);
  const readyRef = useRef(false);

  useEffect(() => {
    readyRef.current = false;
    const hiddenLayer = activeLayer === 0 ? 1 : 0;

    const revealHidden = () => setActiveLayer(hiddenLayer);

    const waitStart = Date.now();
    const timer = setTimeout(function tick() {
      if (readyRef.current || Date.now() - waitStart > SLIDE_DURATION + MAX_PRELOAD_WAIT) {
        revealHidden();
      } else {
        setTimeout(tick, 150);
      }
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [activeLayer]);

  useEffect(() => {
    // Once a layer becomes active, start preloading the slide after next into
    // the now-hidden layer, so it has the full slide duration to buffer.
    const hiddenLayer = activeLayer === 0 ? 1 : 0;
    setLayers((prev) => {
      if (prev[hiddenLayer] === nextUpRef.current) return prev;
      const updated = [...prev];
      updated[hiddenLayer] = nextUpRef.current;
      return updated;
    });
    nextUpRef.current = (nextUpRef.current + 1) % slides.length;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLayer]);

  const jumpTo = (slideIndex) => {
    const hiddenLayer = activeLayer === 0 ? 1 : 0;
    setLayers((prev) => {
      const updated = [...prev];
      updated[hiddenLayer] = slideIndex;
      return updated;
    });
    nextUpRef.current = (slideIndex + 1) % slides.length;
    readyRef.current = false;
    setActiveLayer(hiddenLayer);
  };

  return (
    <div className="hero-bg">
      {[0, 1].map((layer) => {
        const slide = slides[layers[layer]];
        const visible = layer === activeLayer;
        const markReady = () => {
          if (layer !== activeLayer) readyRef.current = true;
        };
        return (
          <div className={`hero-slide${visible ? " visible" : ""}`} key={layer}>
            {slide.type === "video" ? (
              <video
                className="hero-slide-media"
                src={slide.src}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onCanPlay={markReady}
              />
            ) : (
              <img
                className="hero-slide-media"
                src={slide.src}
                alt={slide.alt}
                onLoad={markReady}
              />
            )}
          </div>
        );
      })}
      <div className="hero-overlay" />
      <div className="hero-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            className={`hero-dot${layers[activeLayer] === i ? " active" : ""}`}
            aria-label={`Show slide ${i + 1}`}
            onClick={() => jumpTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
