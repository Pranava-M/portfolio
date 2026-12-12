/* ------------------------------------------------------------------
   All content lives here. Edit this file to change the site.
   ------------------------------------------------------------------ */

export const ME = {
  name: 'Pranav Machireddy',
  role: 'Computer Science student · Amrita Vishwa Vidyapeetham',
  headline: 'I build software that watches, sorts and verifies.',
  sub: 'Third-year CSE student working across full-stack and backend development, computer vision and blockchain. Every project below links to its code on GitHub. Looking for a software engineering internship.',
  email: 'machireddy12@gmail.com',
  github: 'https://github.com/Pranava-M',
  linkedin: 'https://www.linkedin.com/in/pranav-machireddy-554163311',
  resume: 'public/doc/resume.pdf',
  photo: 'public/img/headshot-suit.png'
};

export const STATS = [
  { n: 'PROJECTS', label: 'projects on GitHub' },
  { n: '4',  label: 'internships' },
  { n: '6',  label: 'languages used' },
  { n: '2028', label: 'graduating' }
];

/* `featured: true` puts a project in the main grid with a screenshot.
   Everything else appears in the compact list underneath. */
export const PROJECTS = [
  {
    featured: true,
    name: 'CampusMatch',
    tagline: 'Tells a recruiter which engineering colleges are worth a hiring drive',
    body: 'An HR team states a hiring goal and gets nearby colleges ranked by an explainable score from each college\u2019s NIRF 2025 placement filing. 110 colleges are scored from government data; 13,000+ AICTE institutes are mapped but never scored, because they publish no placement figures.',
    tech: ['Java 17', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'React', 'TypeScript'],
    year: '2026',
    img: 'p-campusmatch.jpg',
    repo: 'https://github.com/Pranava-M/campusmatch',
    study: 'case-campusmatch.html'
  },
  {
    featured: true,
    name: 'VeriCred',
    tagline: 'Credit scoring for gig workers, on a tamper-evident ledger',
    body: 'Gig workers do reliable work and still score in the 400s, because the thing that decides the score is the one thing informal work doesn\u2019t generate. VeriCred scores them on platform history instead and hash-chains every decision onto Polygon, so altering a past record breaks every hash after it.',
    tech: ['Python', 'Flask', 'Solidity', 'Polygon', 'Web3.py'],
    year: '2026',
    img: 'p-vericred.jpg',
    repo: 'https://github.com/Pranava-M/VeriCred',
    study: 'case-vericred.html'
  },
  {
    featured: true,
    name: 'Bookstore Spine',
    tagline: 'Full-stack MERN bookstore with live catalogue and cart',
    body: 'A 96-title catalogue with search, reviews, wishlist and cart behind a REST API over MongoDB. The first thing I built with a real database rather than flat files, so state persists per user on the server instead of living in one browser.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    year: '2026',
    img: 'p-bookstore.jpg',
    repo: 'https://github.com/Pranava-M/bookstore-spine'
  },
  {
    featured: true,
    name: 'College AI Assistant',
    tagline: 'Reads the college WhatsApp groups so students don\u2019t have to',
    body: 'Monitors seven groups and pulls out timetable changes, room moves, cancellations and exam notices. Known senders are matched by rule; only unclassifiable messages go to Gemini, which keeps cost and latency down.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Gemini'],
    year: '2026',
    img: 'p-college.jpg',
    repo: 'https://github.com/Pranava-M/College-Assistant'
  },
  {
    name: 'Athenaeum',
    tagline: 'One library system behind three different interfaces',
    body: 'Browser, Swing desktop and console clients all talk to the same REST API over an embedded HTTP server, so the rules live in one place. Credentials are hashed with PBKDF2-HMAC-SHA256 rather than stored in plain text.',
    tech: ['Java 17', 'Swing', 'REST API', 'PBKDF2'],
    year: '2026',
    img: '',
    repo: 'https://github.com/Pranava-M/Library--Managment'
  },
  {
    featured: true,
    name: 'Magic Karpet',
    tagline: 'Real-time invisibility filter at 19 FPS',
    body: 'Locks onto a coloured cloth by hue and paints a captured background plate over it, live from a webcam. Ghost, glitch, thermal and night-vision modes on top, with live FPS and coverage telemetry on screen.',
    tech: ['Python', 'OpenCV', 'NumPy'],
    year: '2026',
    img: 'p-karpet.jpg',
    repo: 'https://github.com/Pranava-M/Magic-Karpet'
  },
  {
    featured: true,
    name: 'EXPOS-NITC',
    tagline: 'An operating system, built one layer at a time',
    body: 'Filesystem, bootstrap loader, executable handling, interrupts, kernel stack and console output on the XSM machine. Built upward so each layer was verified before the next depended on it \u2014 at this level there is no partial failure to debug from.',
    tech: ['SPL', 'XSM machine', 'Kernel'],
    year: '2026',
    img: '',
    repo: 'https://github.com/Pranava-M/EXPOS-NITC',
    study: 'case-expos.html'
  },

  { name: 'Live Campus', tagline: 'Live crowd levels for campus spaces from CCTV people counts; only the number ever leaves the camera',
    tech: ['Spring Boot', 'WebSockets', 'React', 'TypeScript', 'YOLO', 'OpenCV'], year: '2026',
    img: '', repo: 'https://github.com/Pranava-M/live-campus' },
  { name: 'STM32 Audio Spectrum Analyzer', tagline: 'Real-time 512-point FFT on a microcontroller, drawn as 32 bars and streamed over Bluetooth',
    tech: ['C', 'STM32', 'CMSIS', 'Keil \u00b5Vision'], year: '2026',
    img: '', repo: 'https://github.com/Pranava-M/Real-Time-Audio-Spectrum-Analyzer' },
  { name: 'Consensus Explorer', tagline: 'Nine blockchain consensus algorithms, compared side by side',
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Three.js'], year: '2026',
    img: 'p-consensus.jpg', repo: 'https://github.com/Pranava-M/consensus-Algorithms-Blockchain1' },
  { name: 'Gig Driver Earnings Study', tagline: 'Ten algorithms on a gig-worker dataset; R\u00b2 0.93 on earnings',
    tech: ['Python', 'scikit-learn', 'pandas'], year: '2026',
    img: '', repo: 'https://github.com/Pranava-M/ML_Capstone_Gig_Workers', study: 'case-ml.html' },
  { name: 'Hospital Management', tagline: 'Three roles, one record core, kept apart by design',
    tech: ['Java', 'OOP'], year: '2026',
    img: '', repo: 'https://github.com/Pranava-M/Hospital_mangment_system',
    study: 'case-hospital.html' },
  { name: 'AI Email Sorter', tagline: 'A Gmail agent that files mail into thirteen labels',
    tech: ['Python', 'Gmail API', 'OAuth 2.0', 'Gemini'], year: '2026',
    img: '', repo: 'https://github.com/Pranava-M/AI-Email-Sorting-Agent-Project' },
  { name: 'Hand Gesture Volume Control', tagline: 'System volume from webcam hand tracking',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'Flask'], year: '2025',
    img: '', repo: 'https://github.com/Pranava-M/Hand-Gesture-Volume-Control' },
  { name: 'TicketSpot', tagline: 'Desktop booking app for cinema seats and tables',
    tech: ['Electron', 'JavaScript'], year: '2025',
    img: 'p-ticketspot.jpg', repo: 'https://github.com/Pranava-M/MovieBooking' },
  { name: 'DSA Hand Gesture Game Hub', tagline: 'BFS, DFS, QuickSort and Sudoku backtracking, played with hand gestures',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'Flask'], year: '2025',
    img: '', repo: 'https://github.com/Pranava-M/DSA-Hand-Gesture-Game-Hub' },
  { name: 'Cinematic Portfolio', tagline: 'An earlier five-scene portfolio, written from scratch with no framework or build step',
    tech: ['JavaScript', 'HTML', 'CSS'], year: '2026',
    img: '', repo: 'https://github.com/Pranava-M/portfolio_advance' },
  { name: 'Flood-It Pro', tagline: 'Team project: Java Swing puzzle with BFS flood fill, divide-and-conquer analysis and a greedy bot',
    tech: ['Java', 'Swing', 'BFS', 'Greedy'], year: '2026',
    img: '', repo: 'https://github.com/s79924696-u/Flood-D-C' },
  { name: 'Network Monitor Pro', tagline: 'Team project: real-time network monitor with packet capture, connection manager and health score',
    tech: ['Python', 'Tkinter', 'Networking'], year: '2026',
    img: '', repo: 'https://github.com/poke-Hack/network-analyzier' },
  { name: 'DriveMate', tagline: 'Team project: React rewrite of a ride-sharing and driver-hire website',
    tech: ['React', 'Tailwind CSS', 'Vite'], year: '2026',
    img: '', repo: 'https://github.com/karthik-769/drive-mate' },
  { name: 'Momentum', tagline: 'Team project: single-file habit and goal tracker with dashboard, journal and calendar',
    tech: ['JavaScript', 'HTML', 'CSS'], year: '2026',
    img: '', repo: 'https://github.com/poke-Hack/planner' },
  { name: 'Flood-It Solvers', tagline: 'Four algorithms racing on one board',
    tech: ['Java', 'BFS', 'Dynamic Programming'], year: '2025',
    img: '', repo: 'https://github.com/Pranava-M/DSA-and-DAA' },
  { name: 'Python Projects', tagline: 'Early Python programs: a 2048 game, a dice game, and hospital and movie-booking systems',
    tech: ['Python'], year: '2025',
    img: '', repo: 'https://github.com/Pranava-M/Python-Projects' }
];

export const SKILLS = [
  { group: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C', 'SQL', 'Haskell'] },
  { group: 'Web & full-stack',
    items: ['Spring Boot', 'Spring Security', 'React', 'Next.js', 'Node.js', 'Express', 'Flask', 'REST APIs', 'Electron'] },
  { group: 'Data, ML & vision',
    items: ['PostgreSQL', 'MongoDB', 'pandas', 'scikit-learn', 'OpenCV', 'MediaPipe', 'TensorFlow', 'PyTorch'] },
  { group: 'Systems & tools',
    items: ['Git', 'GitHub Actions', 'Linux', 'Maven', 'Solidity', 'Wireshark', 'Cisco Packet Tracer', 'AWS'] }
];

export const EXPERIENCE = [
  { role: 'Cloud Computing Intern', org: 'IBM SkillBuild', when: 'Mar – May 2026',
    points: ['Studied cloud service models, virtualisation, resource allocation and distributed systems.',
             'Practised deploying and managing applications with attention to scalability and security.'] },
  { role: 'Full-Stack Developer Intern', org: 'QSkill · SR India', when: 'Jan – Feb 2026',
    points: ['Built full-stack applications with modern frameworks, focused on how they scale.',
             'Designed REST API endpoints for data exchange between front end and back end.'],
    proof: 'https://www.linkedin.com/feed/update/urn:li:activity:7429758234929950720/' },
  { role: 'Data Analyst Intern', org: 'Unified Mentor', when: 'Jul – Aug 2025',
    points: ['Cleaned and interpreted real datasets, learning where data goes wrong before analysis begins.',
             'Designed database tables so records could be stored and retrieved efficiently.'],
    proof: 'https://www.linkedin.com/feed/update/urn:li:activity:7358368093477240833/' },
  { role: 'Beta Tester Intern', org: 'RIVALS', when: 'May – Jun 2025',
    points: ['Tested pre-release builds and filed reproducible bug reports against a live release schedule.'],
    proof: 'https://www.linkedin.com/feed/update/urn:li:activity:7345516833577254912/' }
];

export const CERTS = [
  { name: 'AWS Cloud Practitioner Essentials', org: 'Amazon Web Services', when: '2026', img: 'cert-aws.jpg' },
  { name: 'Data Analytics Assessment', org: 'LearnTube.ai', when: '2025', img: 'cert-learntube.jpg' },
  { name: 'CodeSpark 72-Hour Build Challenge', org: 'Unstop · GEC Siwan', when: '2025', img: 'cert-codespark.jpg' },
  { name: 'Snaplocal Innovation Challenge', org: 'Unstop · Snaplocal', when: '2025', img: 'cert-snaplocal.jpg' },
  { name: 'Smart Agentic AI Workshop', org: 'ECLearnix EdTech', when: '2025', img: 'cert-eclearnix.jpg' },
  { name: 'Anokha 2024 — Ragnarok', org: 'Amrita National Techfest', when: '2024', img: 'cert-anokha.jpg' }
];

export const EDUCATION = {
  school: 'Amrita Vishwa Vidyapeetham, Ettimadai',
  degree: 'B.Tech, Computer Science & Engineering',
  when: '2024 – 2028 (expected)',
  detail: '',
  courses: ['Data Structures & Algorithms', 'Object-Oriented Programming',
            'Database Management Systems', 'Computer Networks',
            'Principles of Functional Languages', 'Python Programming',
            'Web Development Fundamentals']
};

/* Case studies — the index page and its search read from this list, and
   each study page uses it for previous / next navigation. */
export const STUDIES = [
  { href: 'case-campusmatch.html', name: 'CampusMatch',
    meta: ['Java', 'Spring Boot', 'React'], year: '2026', read: '7 min',
    hook: 'Real data, or no score',
    body: 'Ranking colleges for a recruiter sounds like a scoring problem. It turned out to be a data problem: which numbers are real, which are only listings, and why showing 13,000 campuses without a score is more honest than guessing one.' },
  { href: 'case-vericred.html', name: 'VeriCred',
    meta: ['Python', 'Solidity', 'Polygon'], year: '2026', read: '6 min',
    hook: 'Why a blockchain', 
    body: 'Gig workers do reliable work and still score in the 400s. Why a blockchain is the right tool here, where it would be the wrong one, and why the property that matters is tamper-evidence rather than decentralisation.' },
  { href: 'case-ml.html', name: 'Predicting gig driver earnings',
    meta: ['Python', 'scikit-learn', 'pandas'], year: '2026', read: '7 min',
    hook: '94% accurate, still useless',
    body: 'Ten algorithms on one dataset. Earnings came out at R\u00b2 0.93; ride completion came out at ROC-AUC 0.52, which is a coin toss. Why accuracy was the wrong metric, and what the honest result says.' },
  { href: 'case-expos.html', name: 'EXPOS-NITC',
    meta: ['SPL', 'XSM machine', 'Kernel'], year: '2026', read: '5 min',
    hook: 'No partial failure',
    body: 'Building an operating system one layer at a time. Why stages beat writing it all at once, and what debugging looks like when a single wrong value means nothing boots.' },
  { href: 'case-hospital.html', name: 'Hospital Management',
    meta: ['Java', 'OOP', 'Design'], year: '2026', read: '5 min',
    hook: 'Three roles, one record',
    body: 'Patients, doctors and administrators all touch the same records. Modelling that with objects rather than screens, and keeping the roles genuinely apart.' }
];

/* GitHub account the site reads new repositories from, and repositories
   that should never appear as projects (profile, this site, exercises). */
export const GITHUB_USER = 'Pranava-M';
export const GITHUB_SKIP = ['Pranava-M', 'portfolio', 'HTML-basic-', 'nitrostack'];

/* Projects page shows this many per page before paging. */
export const PAGE_SIZE = 12;

/* Leave empty and the contact form opens the visitor's mail app instead.
   Get a free key at web3forms.com — no account needed. */
export const WEB3FORMS_KEY = '';
