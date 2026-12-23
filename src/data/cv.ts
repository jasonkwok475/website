export interface Entry {
  title: string;
  when: string;
  detail?: string;
  points?: string[];
}

export const education: Entry[] = [
  {
    title: 'University of British Columbia',
    when: 'Sep 2023 to now',
    detail: 'BASc, Mechanical Engineering, Mechatronics Specialization. Minor in Commerce.',
    points: [
      '91.2% cumulative average',
      'Coursework: mechatronic systems modelling, controls, mechanical vibrations, machine design, electromechanics, data structures and algorithms, digital systems and microcomputers',
    ],
  },
];

export const research: Entry[] = [
  {
    title: 'Undergraduate Research Assistant, Prime Robotics Lab',
    when: 'Sep 2026 to now',
    detail: 'University of British Columbia. Supervisor: Prof. Chao Liu',
    points: [
      "Integrating a modular, bio-inspired tendon-driven hand, replacing OrcaHand V2 fingers with the lab's custom design",
      'Working toward mounting the hand on a robotic arm with vision and real-time digital-twin monitoring',
    ],
  },
  {
    title: 'Undergraduate Research Assistant, Earthquake Engineering Facility',
    when: 'May to Sep 2026',
    detail: 'University of British Columbia. Supervisor: Dr. Carlos E. Ventura',
    points: [
      'Developed and validated two video-based methods for modal analysis of a utility-scale wind turbine, with the University of Chile',
      'Built the optical-flow pipeline and benchmarked it against sub-pixel edge tracking, recovering the fundamental mode near 0.33 Hz',
      'Ran ablation studies on higher-mode identification',
    ],
  },
  {
    title: 'Undergraduate Researcher, UBC REX Program',
    when: 'Sep 2025 to Apr 2026',
    detail: 'University of British Columbia',
    points: [
      'Evaluated alginate-based alternatives to Nafion for aqueous redox flow batteries',
      'Presented a poster at MURC 2026 and published a first-author abstract',
    ],
  },
  {
    title: 'Computer Vision Volunteer, Sarcomere Detection Project',
    when: 'Summer 2025',
    points: ['Developed a custom machine learning model for detecting sarcomere lengths in heart tissue'],
  },
];

export const leadership: Entry[] = [
  {
    title: 'Project Manager, Thrust Vectoring Rocket',
    when: 'Sep 2026 to now',
    detail: 'UBC Rocket',
    points: ['Lead 30 members across four sub-teams building a gimbaled, motor-driven flight testbed'],
  },
  {
    title: 'Software Lead',
    when: 'Sep 2025 to now',
    detail: 'UBC Rocket',
    points: [
      'Lead a team of five on Helios, a distributed telemetry and ground station system',
      'Architected the real-time mission control interface in FastAPI and React',
    ],
  },
  {
    title: 'Project Lead, Tube Furnace',
    when: 'Sep 2025 to Aug 2026',
    detail: 'UBC Hacker Fab',
    points: ['Led a student-built furnace reaching 1000 °C for NMOS transistor fabrication'],
  },
  {
    title: 'Avionics Software Member',
    when: 'Sep 2023 to Sep 2025',
    detail: 'UBC Rocket',
    points: ['Cut ground station environment build time by about 80%'],
  },
];

export const awards = [
  { title: 'Trek Excellence Scholarship', when: '2026, 2024' },
  { title: "Dean's Scholar", when: '2026' },
  { title: 'Best Game Design, Hack the Coast', when: '2026' },
  { title: 'Telus Edge of Innovation, nwHacks', when: '2026' },
  { title: 'Thomas Beeching Scholarship', when: '2025' },
  { title: "Dean's List", when: '2025, 2024' },
];

export const teaching: Entry[] = [
  {
    title: 'Peer tutor, Engineering Undergraduate Society',
    when: '2025 to 2026',
    detail: 'APSC 160 programming, before exams',
  },
  { title: 'Peer mentor, UBC Rocket', when: '2025 to now', detail: 'Engineering coursework support for team members' },
];

export const skills = [
  { group: 'Hardware', items: 'SolidWorks, Onshape, KiCad, Altium, 3D printing' },
  { group: 'Embedded', items: 'STM32, ESP32, Arduino, PID control, motor drivers' },
  { group: 'Vision and ML', items: 'OpenCV, PyTorch, TensorFlow, SAM2, MediaPipe' },
  { group: 'Languages', items: 'Python, C, C++, Go, JavaScript, MATLAB, SQL' },
];
