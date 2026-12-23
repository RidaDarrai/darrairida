import { useRef, useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import LaserFlow from './components/LaserFlow.jsx';
import SlicePortrait from './components/SlicePortrait.jsx';
import TechIcons from './components/TechIcons.jsx';

const ABOUT_TEXT =
  "I'm a Computer Science engineering student passionate about software development, artificial intelligence, and building practical solutions to real-world problems. I enjoy exploring new technologies, tackling technical challenges, and continuously improving my skills. I'm currently looking for a 4–6 month end-of-studies internship (PFE) where I can contribute, learn, and grow as a software engineer.";

export default function App() {
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);
  const surfaceRef = useRef(null);
  const stackFrameRef = useRef(null);

  useEffect(() => {
    const updateViewportWidth = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', updateViewportWidth);
    return () => window.removeEventListener('resize', updateViewportWidth);
  }, []);

  const artboardWidth = 1284;
  const beamPosition =
    viewportWidth > artboardWidth
      ? ((viewportWidth - artboardWidth) / 2 + artboardWidth * 0.62) / viewportWidth
      : 0.62;

  return (
    <>
      <Header />

      <section className="hero" id="about">
        <LaserFlow
          className="hero__laser"
          surfaceRef={surfaceRef}
          beamPosition={beamPosition}
          color="#3847ff"
          intensity={1.8}
          flare={1.5}
          spread={1.5}
          spill={1}
          fog={0.2}
          dust={1.6}
          respectReducedMotion={false}
        />

        {/* Fixed-size artboard: its contents stay centered and unchanged. */}
        <div className="hero__stage">
          <div className="hero__about">
            <h1 className="hero__title">About me :</h1>
            <p className="hero__text">{ABOUT_TEXT}</p>
          </div>

          <SlicePortrait className="hero__portrait" respectReducedMotion={false} />

          <div className="hero__surface" ref={surfaceRef}>
            <iframe
              className="hero__stack-frame"
              ref={stackFrameRef}
              src="./technical-stack-reviewer.html"
              title="Interactive technical stack reviewer"
            />
          </div>

          {/* Floating tech icons that mirror the terminal's active category */}
          <TechIcons iframeRef={stackFrameRef} />
        </div>
      </section>
    </>
  );
}
