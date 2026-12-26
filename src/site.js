/* =====================================================================
   EDIT ONLY THIS FILE. Everything on the site comes from here.
   - image: ""  shows a coloured placeholder. To show a real picture,
     import it below and use its name.
   - An empty list [] hides that whole section.
   - PLACEHOLDER marks text that still needs your real information.
   ===================================================================== */
import portrait1 from '../assets/study1.jpg';
import portrait2 from '../assets/study2.jpg';
import portrait3 from '../assets/study3.jpg';

import clinikoDoctor from '../assets/01_Cliniko/screenshots/Dashboard médecin.png';
import clinikoAdmin from '../assets/01_Cliniko/screenshots/Dashboard administration (statistiques globales, graphiques).png';
import clinikoDoctors from '../assets/01_Cliniko/screenshots/doctors list.png';
import clinikoLanding from '../assets/01_Cliniko/screenshots/landing page.png';

import trafficDemo from '../assets/02_Intelligent Traffic Sign Detection and Recognition System/screenshots/demo-detected-signs.png';
import trafficDataset from '../assets/02_Intelligent Traffic Sign Detection and Recognition System/screenshots/dataset classes.png';
import trafficVideo from '../assets/02_Intelligent Traffic Sign Detection and Recognition System/screenshots/demo-video-inference.png';

import ambulanceWall from '../assets/03_ambulance-dispatch/dispatch-wall.png';
import ambulanceTracking from '../assets/03_ambulance-dispatch/patient-live-tracking.png';
import ambulanceCrew from '../assets/03_ambulance-dispatch/crew-incoming-mission.png';
import ambulanceAudit from '../assets/03_ambulance-dispatch/mission-audit.png';

import typingPractice from '../assets/04_Typing_Tutor/typing-tutor.png';
import typingProgress from '../assets/04_Typing_Tutor/typing-in-progress.png';

// Lighter copies for the web. Originals: assets/05_voyoger/
import voyogerWide from './images/voyoger/voyoger-mockup-5-wide.webp';
import voyogerTrio from './images/voyoger/voyoger-mockup-2-trio.webp';
import voyogerHome from './images/voyoger/voyoger-mockup-1-home.webp';
import voyogerMap from './images/voyoger/voyoger-mockup-4-map.webp';
import voyogerFlatlay from './images/voyoger/voyoger-mockup-3-flatlay.webp';

export const SITE = {
  name: "DARRAI Rida",
  firstName: "Rida",
  avatar: portrait1,
  tagline: "AI & ML undergraduate, full-stack developer.",
  note: "(Hiker at heart)",
  footer: "Thanks for stopping by.",

  // "Currently" lines: text before the link, the link, text after it
  now: [
    { color: "#67e8f9", before: "Working on ", link: "Voyoger", url: "#p-voyoger", after: "." },
    { color: "#3b82f6", before: "Exploring software development and AI through ", link: "my projects", url: "#portfolio", after: "." },
    { color: "#10b981", before: "Looking for a ", link: "4–6 month end-of-studies internship (PFE)", url: "mailto:ridadarraiprofessional@gmail.com", after: "." }
  ],

  // icon can be: github, linkedin, instagram, x, mail
  // url: "" keeps the icon but makes it unclickable (marked "Coming soon")
  social: [
    { icon: "x", label: "X", url: "" }, // add your link when you have an account
    { icon: "github", label: "GitHub", url: "https://github.com/RidaDarrai" },
    { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/darrai-rida" },
    { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/darrai_rida" },
    { icon: "mail", label: "Email", url: "mailto:ridadarraiprofessional@gmail.com" }
  ],

  // The four illustrated steps on the home page. The drawings are in src/process.js
  processIntro: ["How I build my projects", "From a rough sketch to a finished product"],
  process: ["Whiteboard", "Design", "Development", "Shipped"],

  personalIntro: ["Personal Projects", "Practical solutions to real-world problems"],
  clientIntro: ["Portfolio", "One line about the work you do for others"], // PLACEHOLDER
  writingIntro: ["Writing", "One line about what you write"], // PLACEHOLDER
  photosIntro: ["Photos", "One line about your pictures"], // PLACEHOLDER

  // Each id must be unique, lowercase, with dashes. sidebar: true adds a shortcut.
  // category: "ai" lists a project in the Portfolio page's AI tab; all others go in Full Stack.
  // live: true shows a green dot. url adds a "Visit project" button.
  // A body item is a paragraph, a "## heading", or { image, title, caption }.
  personal: [
    { id: "cliniko", name: "Cliniko", short: "Medical SaaS for Moroccan outpatient care", color: "#0284c7", image: clinikoDoctor, live: false, sidebar: true, tags: ["Medical SaaS", "React", "ASP.NET Core"], url: "",
      body: [
        "An intelligent medical SaaS platform tailored to Moroccan outpatient care, connecting patients, doctors, laboratories and administrators.",
        "## The problem",
        "Fragmented appointments, consultations, medical records and prescriptions across healthcare providers.",
        "## Technologies",
        "React, Vite, JavaScript, Tailwind CSS, ASP.NET Core Web API, Entity Framework Core, PostgreSQL, Redis, SignalR, Docker, Nginx, Swagger, Prometheus, Grafana, Serilog and Seq.",
        "## What I learned",
        "Software architecture and SOLID principles, full-stack development, API integration and database management, real-time communication, caching and rate limiting.",
        "## Screens",
        { image: clinikoDoctor, title: "Doctor Dashboard", caption: "Practice cockpit surfacing today’s agenda, patient panel, reminders and revenue at a glance." },
        { image: clinikoAdmin, title: "Administration Dashboard", caption: "Platform command center with user stats, doctor verification and record review queues." },
        { image: clinikoDoctors, title: "Doctors List", caption: "Searchable directory filtering available doctors by specialty, city, rating and fee." },
        { image: clinikoLanding, title: "Landing Page", caption: "Public face of the platform with quick specialty search and appointment booking." }
      ] },
    { id: "traffic-sign-detection", name: "Traffic Sign Detection", category: "ai", short: "Finds traffic signs and sorts them into 43 classes", color: "#b45309", image: trafficDemo, live: false, sidebar: true, tags: ["Computer Vision", "PyTorch", "YOLOv8s"], url: "",
      body: [
        "A two-stage computer vision system that detects traffic signs and classifies them into 43 categories.",
        "## The problem",
        "Automatically locating and recognizing small traffic signs in road imagery and video.",
        "## Result",
        "99.56% classifier test accuracy and 90.22% detection mAP50–95.",
        "## Technologies",
        "Python, PyTorch, CUDA, YOLOv8s, SignCNN, OpenCV, Streamlit, GTSDB and GTSRB.",
        "## What I learned",
        "Object detection and CNN development, dataset preparation and leakage prevention, cross-validation and model evaluation, real-time inference.",
        "## Screens",
        { image: trafficDemo, title: "Detection Demo", caption: "Two-stage pipeline flags every sign in a road frame and crops each detection for review." },
        { image: trafficDataset, title: "Dataset Classes", caption: "The 43 GTSRB sign classes grouped into prohibitory, danger, mandatory and other." },
        { image: trafficVideo, title: "Video Inference", caption: "Frame-by-frame recognition over video on CUDA with a configurable inspection length." }
      ] },
    { id: "ambulance-dispatch", name: "Ambulance Dispatch", short: "Real-time ambulance coordination", color: "#dc2626", image: ambulanceWall, live: false, sidebar: true, tags: ["Real-time", "Flutter", "Firebase"], url: "",
      body: [
        "A real-time ambulance coordination platform with patient and crew mobile applications and a dispatcher web console.",
        "## The problem",
        "Coordinating emergency requests, ambulance assignments, locations and communication.",
        "## Technologies",
        "React, Vite, Leaflet, OpenStreetMap, Flutter, Dart, Firebase, Firestore, Realtime Database, Cloud Functions and OSRM.",
        "## What I learned",
        "Real-time synchronization, cross-platform development, geolocation and route calculation, mission lifecycle modeling and MERISE.",
        "## Screens",
        { image: ambulanceWall, title: "Dispatch Wall", caption: "Live console pairing queued requests with the nearest free unit over a city map." },
        { image: ambulanceTracking, title: "Patient Live Tracking", caption: "Patients follow their assigned ambulance in real time with ETA and status updates." },
        { image: ambulanceCrew, title: "Crew Missions", caption: "Crew app accepts incoming emergencies, plots the route and drives the mission lifecycle." },
        { image: ambulanceAudit, title: "Mission History", caption: "Audited record of every mission with timings from dispatch to resolution." }
      ] },
    { id: "smart-typing-tutor", name: "Smart Typing Tutor", short: "Typing practice with live feedback", color: "#7c3aed", image: typingPractice, live: false, sidebar: true, tags: ["Desktop app", "Python", "MySQL"], url: "",
      body: [
        "A desktop typing practice application with an interactive virtual keyboard, live feedback and performance tracking.",
        "## The problem",
        "Helping learners improve typing speed and accuracy through immediate feedback.",
        "## Technologies",
        "Python, Tkinter, Pygame and MySQL.",
        "## What I learned",
        "Desktop GUI development, event-driven programming, keyboard interaction, WPM and accuracy calculations, database integration.",
        "## Screens",
        { image: typingPractice, title: "Typing Practice", caption: "Interactive lessons on a virtual keyboard that reacts to every keystroke." },
        { image: typingProgress, title: "Progress Indicator", caption: "Live progress bar tracking speed and accuracy through the exercise." }
      ] },
    { id: "voyoger", name: "Voyoger", short: "Turns travel reels into a trip plan", color: "#0b5d56", image: voyogerWide, live: false, sidebar: true, tags: ["Design phase", "Android", "Open source"], url: "",
      body: [
        "An open-source Android app that turns travel reels into a trip plan. It is currently in the design phase: the screens below are mockups, not a finished app.",
        "## The idea",
        "Share a travel video with Voyoger and it lists the places that appear in it. You choose which ones to keep, correct anything that looks wrong, and get a day-by-day plan on a map.",
        "## Planned features",
        "Finding places from a video’s caption, speech and on-screen text. Saved places in one spot, with filters and a map view. Daily routes that group nearby stops and show walking times. Opening hours, prices and directions for each place, with a link back to the original video.",
        "## Mockups",
        { image: voyogerTrio, title: "Welcome, Home and Explore", caption: "The opening screen, with saved places on one side and trending destinations on the other." },
        { image: voyogerHome, title: "Saved Places", caption: "Places kept from a video, with category filters and a shortcut to the route." },
        { image: voyogerMap, title: "Trip Plan", caption: "A three-day Lisbon example: nearby stops grouped by day, with the walking route and times." },
        { image: voyogerFlatlay, title: "Screen Overview", caption: "The main screens together, from trip overview to place details." },
        "## Photo credits",
        "Photos cropped to fit, via Wikimedia Commons. CC BY-SA 4.0: Hansfotos, Simon Burchell, Diego Delso, Øyvind Holmstad, Lance Vanlewen. CC BY-SA 3.0: Alvesgaspar, Uwe Aranas. CC BY-SA 2.0: Vitor Oliveira. CC BY 2.0: Vitor Oliveira, Mon Œil, Pedro Ribeiro Simões, Luis Ascenso Photography. CC BY 4.0: Kent Wang. CC0: Brooke Cagle. Opening photo: Haris khan, Unsplash. Maps © OpenStreetMap contributors."
      ] }
  ],

  // Client work. Empty hides the "Portfolio" section on the home page. Example:
  // { id: "client-one", name: "Name", year: "2026", short: "One line.", color: "#1e293b", image: "", tags: ["Web app"], url: "", body: ["The brief, your role and the result."] }
  client: [],

  // Two moving rows of icons. Files are in public/icons.
  skillsTitle: "Skills and tools I know how to use",
  skills: [
    [
      ["react", "React"], ["typescript", "TypeScript"], ["angular", "Angular"], ["tailwind", "Tailwind CSS"],
      ["java", "Java / Spring"], ["dotnet", "C# / .NET"], ["symfony", "PHP / Symfony"], ["python", "Python"],
      ["swagger", "REST APIs"], ["mysql", "MySQL"], ["mssql", "SQL Server"], ["mongodb", "MongoDB"]
    ],
    [
      ["pandas", "Pandas"], ["numpy", "NumPy"], ["matplotlib", "Matplotlib"], ["sklearn", "Machine Learning"],
      ["tensorflow", "Deep Learning"], ["huggingface", "NLP"], ["docker", "Docker"], ["git", "Git"], ["linux", "Linux"],
      ["jenkins", "Jenkins"], ["sonarqube", "SonarQube"], ["grafana", "Grafana"], ["prometheus", "Prometheus"]
    ]
  ],

  // PLACEHOLDER. Newest first. date is YEAR-MONTH-DAY.
  writing: [
    { id: "first-post", title: "Title of your latest article", date: "2026-11-20", body: ["Your article goes here. Each item in this list is one paragraph.", "## A heading starts with two hashes", "Then the text carries on."] },
    { id: "second-post", title: "Something you learned recently", date: "2026-06-04", body: ["Your article goes here."] },
    { id: "third-post", title: "How you built one of your projects", date: "2025-09-15", body: ["Your article goes here."] }
  ],

  // PLACEHOLDER
  photos: [
    { image: "", color: "#0369a1" }, { image: "", color: "#4d7c0f" }, { image: "", color: "#7c3aed" }, { image: "", color: "#b45309" }
  ],

  about: {
    title: "Hi again, I'm Rida!",
    photos: [
      { image: portrait1, name: "Studio portrait of Rida" },
      { image: portrait2, name: "Black and white portrait of Rida" },
      { image: portrait3, name: "Rida outdoors in front of a flowering tree" }
    ],
    // ==words== get a hand-drawn underline
    body: [
      "I'm a creative developer living in Morocco, and I like to learn new things. I'm seeking new experiences that complement my courses and grow my skills. I use AI to create ==user-centered websites, SaaS solutions and apps that convert==.",
      "I am a diligent person.",
      "If you have a problem that needs solving and you don't explain it to me, I will never work with you.",
      "If you have a problem that needs solving and you do explain it to me, I will ==sit with you, design with you, deliver beyond your expectations==, and keep maintaining your product.",
      "I'm a hiker at heart. I love outdoor adventures, and I make sure to keep a balance between time away from a laptop screen and my developer life.",
      "I'm currently working on ==Voyoger==."
    ],
    button: { label: "Email me", url: "mailto:ridadarraiprofessional@gmail.com" }
  }
};
