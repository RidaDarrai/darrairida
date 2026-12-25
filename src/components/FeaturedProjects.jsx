import { useEffect, useRef, useState } from 'react';

/* Full-color project screenshots (bundled by Vite from /assets). */
import clinikoDashboard from '../../assets/01_Cliniko/screenshots/Dashboard médecin.png';
import clinikoAdmin from '../../assets/01_Cliniko/screenshots/Dashboard administration (statistiques globales, graphiques).png';
import clinikoRoster from '../../assets/01_Cliniko/screenshots/doctors list.png';
import clinikoLanding from '../../assets/01_Cliniko/screenshots/landing page.png';

import trafficDemo from '../../assets/02_Intelligent Traffic Sign Detection and Recognition System/screenshots/demo-detected-signs.png';
import trafficDataset from '../../assets/02_Intelligent Traffic Sign Detection and Recognition System/screenshots/dataset classes.png';
import trafficVideo from '../../assets/02_Intelligent Traffic Sign Detection and Recognition System/screenshots/demo-video-inference.png';

import ambulanceWall from '../../assets/03_ambulance-dispatch/dispatch-wall.png';
import ambulanceTracking from '../../assets/03_ambulance-dispatch/patient-live-tracking.png';
import ambulanceCrew from '../../assets/03_ambulance-dispatch/crew-incoming-mission.png';
import ambulanceHistory from '../../assets/03_ambulance-dispatch/mission-audit.png';

import typingPractice from '../../assets/04_Typing_Tutor/typing-tutor.png';
import typingProgress from '../../assets/04_Typing_Tutor/typing-in-progress.png';

/* ------------------------------------------------------------------ *
 * Featured projects — 2x2 bento overview that slides open into an
 * expanding-accordion screenshot gallery (layout + motion ported from
 * the featured_projects_portfolio_showcase reference).
 * ------------------------------------------------------------------ */
const PROJECTS = [
  {
    key: 'cliniko',
    title: 'Cliniko',
    category: 'Medical SaaS',
    accent: '#7dd3fc',
    ambient: 'rgba(125, 211, 252, 0.45)',
    intro:
      'An intelligent medical SaaS platform tailored to Moroccan outpatient care, connecting patients, doctors, laboratories and administrators.',
    problem:
      'Fragmented appointments, consultations, medical records and prescriptions across healthcare providers.',
    tech: [
      'React', 'Vite', 'JavaScript', 'Tailwind CSS',
      'ASP.NET Core Web API', 'Entity Framework Core',
      'PostgreSQL', 'Redis', 'SignalR',
      'Docker', 'Nginx', 'Swagger',
      'Prometheus', 'Grafana', 'Serilog', 'Seq',
    ],
    learnings: [
      'Software architecture & SOLID principles',
      'Full-stack development',
      'API integration & database management',
      'Real-time communication, caching & rate limiting',
    ],
    panels: [
      {
        img: clinikoDashboard, rail: 'Dashboard', title: 'Doctor Dashboard',
        desc: 'Practice cockpit surfacing today’s agenda, patient panel, reminders and revenue at a glance.',
        meta: 'ASP.NET Core • SignalR',
      },
      {
        img: clinikoAdmin, rail: 'Admin', title: 'Administration Dashboard',
        desc: 'Platform command center with user stats, doctor verification and record review queues.',
        meta: 'PostgreSQL • Redis',
      },
      {
        img: clinikoRoster, rail: 'Roster', title: 'Doctors List',
        desc: 'Searchable directory filtering available doctors by specialty, city, rating and fee.',
        meta: 'Entity Framework Core',
      },
      {
        img: clinikoLanding, rail: 'Landing', title: 'Landing Page',
        desc: 'Public face of the platform with quick specialty search and appointment booking.',
        meta: 'React • Tailwind CSS',
      },
    ],
  },
  {
    key: 'traffic',
    title: 'Traffic Sign Detection',
    category: 'Computer Vision',
    accent: '#fbbf24',
    ambient: 'rgba(251, 191, 36, 0.45)',
    intro:
      'A two-stage computer vision system that detects traffic signs and classifies them into 43 categories.',
    problem:
      'Automatically locating and recognizing small traffic signs in road imagery and video.',
    result: '99.56% classifier test accuracy · 90.22% detection mAP50–95',
    tech: ['Python', 'PyTorch', 'CUDA', 'YOLOv8s', 'SignCNN', 'OpenCV', 'Streamlit', 'GTSDB', 'GTSRB'],
    learnings: [
      'Object detection & CNN development',
      'Dataset preparation & leakage prevention',
      'Cross-validation & model evaluation',
      'Real-time inference',
    ],
    panels: [
      {
        img: trafficDemo, rail: 'Detection', title: 'Detection Demo',
        desc: 'Two-stage pipeline flags every sign in a road frame and crops each detection for review.',
        meta: 'YOLOv8s • OpenCV',
      },
      {
        img: trafficDataset, rail: 'Dataset', title: 'Dataset Classes',
        desc: 'The 43 GTSRB sign classes grouped into prohibitory, danger, mandatory and other.',
        meta: 'GTSDB • GTSRB',
      },
      {
        img: trafficVideo, rail: 'Video', title: 'Video Inference',
        desc: 'Frame-by-frame recognition over video on CUDA with a configurable inspection length.',
        meta: 'PyTorch • CUDA',
      },
    ],
  },
  {
    key: 'ambulance',
    title: 'Ambulance Dispatch',
    category: 'Real-time Coordination',
    accent: '#f87171',
    ambient: 'rgba(248, 113, 113, 0.45)',
    intro:
      'A real-time ambulance coordination platform with patient and crew mobile applications and a dispatcher web console.',
    problem:
      'Coordinating emergency requests, ambulance assignments, locations and communication.',
    tech: [
      'React', 'Vite', 'Leaflet', 'OpenStreetMap',
      'Flutter', 'Dart', 'Firebase', 'Firestore',
      'Realtime Database', 'Cloud Functions', 'OSRM',
    ],
    learnings: [
      'Real-time synchronization',
      'Cross-platform development',
      'Geolocation & route calculation',
      'Mission lifecycle modeling & MERISE',
    ],
    panels: [
      {
        img: ambulanceWall, rail: 'Dispatch', title: 'Dispatch Wall',
        desc: 'Live console pairing queued requests with the nearest free unit over a city map.',
        meta: 'React • Leaflet',
      },
      {
        img: ambulanceTracking, rail: 'Tracking', title: 'Patient Live Tracking',
        desc: 'Patients follow their assigned ambulance in real time with ETA and status updates.',
        meta: 'Firestore • Realtime DB',
      },
      {
        img: ambulanceCrew, rail: 'Crew', title: 'Crew Missions',
        desc: 'Crew app accepts incoming emergencies, plots the route and drives the mission lifecycle.',
        meta: 'Flutter • OSRM',
      },
      {
        img: ambulanceHistory, rail: 'History', title: 'Mission History',
        desc: 'Audited record of every mission with timings from dispatch to resolution.',
        meta: 'Cloud Functions',
      },
    ],
  },
  {
    key: 'typing',
    title: 'Smart Typing Tutor',
    category: 'Desktop Application',
    accent: '#c4b5fd',
    ambient: 'rgba(196, 181, 253, 0.45)',
    intro:
      'A desktop typing practice application with an interactive virtual keyboard, live feedback and performance tracking.',
    problem:
      'Helping learners improve typing speed and accuracy through immediate feedback.',
    tech: ['Python', 'Tkinter', 'Pygame', 'MySQL'],
    learnings: [
      'Desktop GUI development',
      'Event-driven programming',
      'Keyboard interaction',
      'WPM & accuracy calculations',
      'Database integration',
    ],
    panels: [
      {
        img: typingPractice, rail: 'Practice', title: 'Typing Practice',
        desc: 'Interactive lessons on a virtual keyboard that reacts to every keystroke.',
        meta: 'Python • Tkinter',
      },
      {
        img: typingProgress, rail: 'Progress', title: 'Progress Indicator',
        desc: 'Live progress bar tracking speed and accuracy through the exercise.',
        meta: 'Pygame • MySQL',
      },
    ],
  },
];

/* Reference motion timings (ms). */
const OPEN_MS = 260; // bento exit clears before the detail view reveals
const ENTER_UNLOCK_MS = 650; // accordion hover unlocks after its entrance
const CLOSE_REVEAL_MS = 260; // detail view clears before the bento returns
const CLOSE_FINISH_MS = 360; // bento slide-back settles, then unlock

const pad2 = (n) => String(n).padStart(2, '0');

export default function FeaturedProjects() {
  const [openKey, setOpenKey] = useState(null); // active project (null = overview)
  const [bentoOut, setBentoOut] = useState(false); // bento sliding out / hidden
  const [detailOn, setDetailOn] = useState(false); // detail view visible
  const [panelsIn, setPanelsIn] = useState(false); // panels carry is-entered
  const [entering, setEntering] = useState(false); // container is-entering lock
  const [locked, setLocked] = useState(false); // transition lock (is-locked)
  const [closing, setClosing] = useState(false); // close-exit classes
  const [activeIdx, setActiveIdx] = useState(0); // expanded accordion panel

  const timersRef = useRef([]);
  const movedRef = useRef(false); // pointer moved since the detail opened
  const lastCardRef = useRef(null); // bento card to restore focus to
  const sectionRef = useRef(null);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };
  const later = (fn, ms) => {
    timersRef.current.push(setTimeout(fn, ms));
  };

  useEffect(() => clearTimers, []);

  /* Preload every gallery image when the section approaches the viewport,
     so opening a project never flashes an empty panel. */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          PROJECTS.forEach((p) => p.panels.forEach((s) => { new Image().src = s.img; }));
          io.disconnect();
        }
      },
      { rootMargin: '600px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const project = PROJECTS.find((p) => p.key === openKey) || null;
  /* The hero panel (project brief) is always the last, initially active panel;
     its image is the same cover shot the bento card uses. */
  const panels = project
    ? [
        ...project.panels,
        { img: project.panels[0].img, rail: project.title, hero: true },
      ]
    : [];

  /* ---- open: bento slides out, then the accordion staggers in ---- */
  const openProject = (p, cardEl) => {
    if (locked || openKey) return;
    clearTimers();
    lastCardRef.current = cardEl;
    movedRef.current = false;
    setLocked(true);
    setOpenKey(p.key);
    setBentoOut(true);
    setDetailOn(false);
    setPanelsIn(false);
    setEntering(false);
    setClosing(false);
    setActiveIdx(p.panels.length); // hero index = after the screenshots

    later(() => {
      setDetailOn(true);
      /* Short timeout instead of rAF: the entrance must land before the
         unlock timer even when frames are slow (heavy canvas behind us). */
      later(() => {
        setPanelsIn(true);
        setEntering(true);
      }, 50);
      later(() => {
        setLocked(false);
        setEntering(false);
      }, ENTER_UNLOCK_MS);
    }, OPEN_MS);
  };

  /* ---- close: panels exit, then the bento slides back in ---- */
  const closeProject = () => {
    if (locked || !openKey) return;
    clearTimers();
    setLocked(true);
    setClosing(true);
    setPanelsIn(false);
    setDetailOn(false);

    later(() => {
      setBentoOut(false);
      later(() => {
        setClosing(false);
        setOpenKey(null);
        setLocked(false);
        lastCardRef.current?.focus({ preventScroll: true });
      }, CLOSE_FINISH_MS);
    }, CLOSE_REVEAL_MS);
  };

  /* Escape returns to the overview (unless a transition is running). */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && openKey && !locked) closeProject();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openKey, locked]);

  /* ---- bento: mouse-following spotlight ---- */
  const onSpotMove = (e) => {
    if (openKey) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - r.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - r.top}px`);
    card.style.setProperty('--spotlight-opacity', '1');
  };
  const onSpotLeave = (e) => {
    e.currentTarget.style.setProperty('--spotlight-opacity', '0');
  };

  /* ---- accordion: hover / focus / click switches the active panel ---- */
  const activate = (i) => {
    if (!locked) setActiveIdx(i);
  };
  const onPanelEnter = (i) => {
    if (locked || !movedRef.current) return;
    activate(i);
  };
  const onPanelClick = (i) => {
    movedRef.current = true;
    activate(i);
  };

  const bentoCls = [
    'bento-grid-container',
    openKey ? 'is-transitioning' : '',
    bentoOut ? 'is-hidden' : '',
  ].filter(Boolean).join(' ');

  const detailCls = ['detail-view', detailOn ? '' : 'is-hidden'].filter(Boolean).join(' ');
  const cardsCls = [
    'cards',
    entering ? 'is-entering' : '',
    locked ? 'is-locked' : '',
  ].filter(Boolean).join(' ');

  return (
    <section className="projects" id="projects" ref={sectionRef} aria-label="Featured projects">
      <div className="projects__inner">
        <header className="projects__header">
          <div className="projects__header-main">
            {project && (
              <button type="button" className="projects__back" onClick={closeProject}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Back to projects
              </button>
            )}
            <h2 className="projects__title">{project ? project.title : 'Featured projects :'}</h2>
            <p className="projects__subtitle">
              {project
                ? project.category
                : 'Select any project card to slide open its interactive screenshot gallery.'}
            </p>
          </div>
          {project && (
            <p className="projects__hint">Hover or tap a panel to open it</p>
          )}
        </header>

        {/* Overflow-hidden stage: strictly mutually exclusive views */}
        <div className="projects__stage">
          {/* VIEW 1: 2x2 interactive bento grid */}
          <section className={bentoCls} aria-label="Featured projects overview">
            {[
              { row: 0, cards: [PROJECTS[0], PROJECTS[1]] },
              { row: 1, cards: [PROJECTS[2], PROJECTS[3]] },
            ].map((rowDef, rowIdx) => (
              <div className="bento-row" key={rowIdx}>
                {rowDef.cards.map((p, colIdx) => {
                  const cardNo = rowIdx * 2 + colIdx + 1; // 1..4
                  const col = colIdx === 0 ? 'left' : 'right';
                  return (
                    <article
                      key={p.key}
                      className={`bento-card${bentoOut ? (col === 'left' ? ' slide-out-left' : ' slide-out-right') : ''}`}
                      data-card={cardNo}
                      data-col={col}
                      tabIndex={0}
                      role="button"
                      aria-label={`Open ${p.title}`}
                      style={{ backgroundImage: `url('${p.panels[0].img}')`, '--amb': p.ambient }}
                      onClick={(e) => openProject(p, e.currentTarget)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openProject(p, e.currentTarget);
                        }
                      }}
                      onPointerMove={onSpotMove}
                      onPointerLeave={onSpotLeave}
                    >
                      <div className="bento-ambient" />
                      <div className="bento-scrim" />
                      <div className="bento-caption">
                        <div className="bento-caption__text">
                          <span className="bento-caption__category" style={{ color: p.accent }}>
                            {p.category}
                          </span>
                          <p className="bento-caption__desc">
                            <strong>{p.title}.</strong> {p.intro}
                          </p>
                        </div>
                        <span className="view-pill" aria-hidden="true">
                          View
                          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ))}
          </section>

          {/* VIEW 2: expanding accordion screenshot gallery */}
          {project && (
            <section className={detailCls} aria-label="Selected project details">
              <div className={cardsCls} onPointerMove={() => { movedRef.current = true; }}>
                {panels.map((panel, i) => {
                  const isHero = panel.hero === true;
                  const isActive = i === activeIdx;
                  const cls = ['acc-card'];
                  if (isActive) cls.push('is-active');
                  if (isHero) cls.push('is-hero-entry');
                  /* On close the active panel keeps is-entered and only fades. */
                  if (panelsIn || (closing && isActive)) cls.push('is-entered');
                  if (closing) cls.push(isActive ? 'is-exiting-hero' : 'is-exiting-left');

                  return (
                    <article
                      key={`${openKey}-${i}`}
                      className={cls.join(' ')}
                      tabIndex={0}
                      aria-label={isHero ? `${project.title} overview` : panel.title}
                      style={{ backgroundImage: `url('${panel.img}')` }}
                      onMouseEnter={() => onPanelEnter(i)}
                      onFocus={() => activate(i)}
                      onClick={() => onPanelClick(i)}
                    >
                      <div className="card-scrim" />
                      <div className="card-shadow" />
                      <span className="card-index">{pad2(i + 1)}</span>
                      <span className="card-rail-title">{panel.rail}</span>

                      {isHero ? (
                        <div className="card-content card-content--brief">
                          <p className="card-eyebrow">
                            Featured Project {pad2(PROJECTS.findIndex((p) => p.key === openKey) + 1)}
                          </p>
                          <h3 className="card-title">{project.title}</h3>
                          <p className="card-desc">{project.intro}</p>

                          <div className="brief-block">
                            <span className="brief-label">Problem</span>
                            <p className="brief-text">{project.problem}</p>
                          </div>

                          {project.result && (
                            <p className="brief-result">{project.result}</p>
                          )}

                          <div className="brief-block">
                            <span className="brief-label">Technologies</span>
                            <div className="chip-row">
                              {project.tech.map((t) => (
                                <span className="chip" key={t}>{t}</span>
                              ))}
                            </div>
                          </div>

                          <div className="brief-block">
                            <span className="brief-label">Key learnings</span>
                            <div className="chip-row">
                              {project.learnings.map((l) => (
                                <span className="chip chip--learning" key={l}>{l}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="card-content">
                          <p className="card-eyebrow">Screen {pad2(i + 1)}</p>
                          <h3 className="card-title">{panel.title}</h3>
                          <p className="card-desc">{panel.desc}</p>
                          <div className="card-footer">
                            <span className="card-meta">{panel.meta}</span>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}
