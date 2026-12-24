import { useRef, useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import LaserFlow from './components/LaserFlow.jsx';
import SlicePortrait from './components/SlicePortrait.jsx';
import TechIcons from './components/TechIcons.jsx';

const ABOUT_TEXT =
  "I'm a Computer Science engineering student passionate about software development, artificial intelligence, and building practical solutions to real-world problems. I enjoy exploring new technologies, tackling technical challenges, and continuously improving my skills. I'm currently looking for a 4–6 month end-of-studies internship (PFE) where I can contribute, learn, and grow as a software engineer.";

export default function App() {
  /* clientWidth excludes the scrollbar, so the artboard scale matches the
     width the hero actually has (100vw would overshoot and crop the sides). */
  const [viewportWidth, setViewportWidth] = useState(() => document.documentElement.clientWidth);
  const surfaceRef = useRef(null);
  const stackFrameRef = useRef(null);

  useEffect(() => {
    const updateViewportWidth = () => setViewportWidth(document.documentElement.clientWidth);
    window.addEventListener('resize', updateViewportWidth);
    return () => window.removeEventListener('resize', updateViewportWidth);
  }, []);

  const artboardWidth = 1284;
  const beamPosition =
    viewportWidth > artboardWidth
      ? ((viewportWidth - artboardWidth) / 2 + artboardWidth * 0.62) / viewportWidth
      : 0.62;
  /* The hand-placed icon/terminal board keeps its 1284px geometry and is
     scaled down as a single unit on narrower screens, so the curated icon
     slots never collide with the terminal or the about column. */
  const boardScale = Math.min(1, viewportWidth / artboardWidth);

  return (
    <>
      <Header />

      <section className="hero" id="about" style={{ '--s': boardScale }}>
        <LaserFlow
          className="hero__laser"
          surfaceRef={surfaceRef}
          beamPosition={beamPosition}
          color="#3847ff"
          intensity={1.08}
          flare={0.8}
          spread={0.8}
          spill={1}
          fog={0.2}
          dust={1.6}
          respectReducedMotion={false}
        />

        <div className="hero__stage">
          {/* Fluid top: two columns that reflow with the viewport. */}
          <div className="hero__top">
            <div className="hero__about">
              <h1 className="hero__title">About me :</h1>
              <p className="hero__text">{ABOUT_TEXT}</p>
            </div>

            <SlicePortrait className="hero__portrait" respectReducedMotion={false} />
          </div>

          {/* Hand-placed artboard (icons + terminal), scaled as one unit. */}
          <div className="hero__board">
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
        </div>
      </section>
    </>
  );
}
