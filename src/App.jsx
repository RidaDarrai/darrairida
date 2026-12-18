import { useRef, useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import LaserFlow from './components/LaserFlow.jsx';
import SlicePortrait from './components/SlicePortrait.jsx';

const ABOUT_TEXT =
  "I'm a Computer Science engineering student passionate about software development, artificial intelligence, and building practical solutions to real-world problems. I enjoy exploring new technologies, tackling technical challenges, and continuously improving my skills. I'm currently looking for a 4–6 month end-of-studies internship (PFE) where I can contribute, learn, and grow as a software engineer.";

export default function App() {
  const [theme, setTheme] = useState('dark');
  const surfaceRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <Header theme={theme} onToggleTheme={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))} />

      <section className="hero" id="about">
        <LaserFlow
          surfaceRef={surfaceRef}
          beamPosition={0.62}
          color="#3847ff"
          intensity={1.8}
          flare={1.5}
          spread={1.5}
          spill={1}
          fog={0.2}
          dust={1.6}
          theme={theme}
          respectReducedMotion={false}
        />

        <h1 className="hero__title">About me :</h1>

        <p className="hero__text">{ABOUT_TEXT}</p>

        <SlicePortrait className="hero__portrait" respectReducedMotion={false} />

        <div className="hero__surface" ref={surfaceRef} aria-hidden="true" />
      </section>
    </>
  );
}
