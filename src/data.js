/* ==================================================================
   data.js — every piece of content on the site lives here.
   Edit this file; the components never need to change.
   ================================================================== */

export const PROFILE = {
  first: "Dhruv",
  last: "Chaphekar",
  fullName: "Dhruv Chirayu Chaphekar",
  tagline: "Aspiring Mechanical Engineer • Mathematics Olympiad Competitor • Lodha Genius Scholar",
  location: "Nashik, India",
  email: "",
  phone: "",
  bio: [
    "I am Dhruv Chirayu Chaphekar, a Grade 9 student at Fravashi International Academy, Nashik. I am fascinated by mathematics and enjoy exploring ideas that extend beyond the school curriculum. Mathematics Olympiads and academic competitions have encouraged me to think creatively, approach problems from different perspectives, and develop logical reasoning.",
    "My long-term aspiration is to study Mechanical Engineering, a field that combines mathematical thinking with practical problem solving and innovation. I enjoy challenging myself through Olympiads, enrichment programs, and independent learning experiences that encourage curiosity beyond the classroom.",
    "Outside academics, I have been learning the acoustic guitar for the past four years and enjoy reading across a variety of subjects. I am also interested in chess, speedcubing (3×3, 4×4, Mirror Cube and Skewb) and 3D printing, which allow me to combine creativity with analytical thinking.",
  ],
  quote:
    "I enjoy challenging myself through Olympiads, enrichment programs, and independent learning experiences that encourage curiosity beyond the classroom.",
  socials: {
    github: "",
    scholar: "",
    linkedin: "",
    codeforces: "",
    fide: "",
    imo: "",
    wespa: "",
    twitter: "",
  },
  cv: "",
  photo: "/placeholder.png",
  aboutPhoto: "/photo.jpg",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work Experience", to: "/work" },
  { label: "Areas of Interest", to: "/publications" },
  { label: "Achievements", to: "/awards" },
  { label: "Beyond Academics", to: "/sports" },
];

/* ---- Experience (renders as "Work Experience" cards) — Summer Programmes ---- */

export const EXPERIENCE = [
  {
    slug: "lodha-genius-programme-2026",
    role: "Scholar — Lodha Genius Programme",
    org: "Ashoka University",
    logo: "",
    location: "",
    dates: "Summer 2026",
    meta: "Summer 2026 ·",
    badge: "Scholarship Programme",
    desc: "Selected to attend the Lodha Genius Programme on a full scholarship, engaging in advanced academic discussions and interdisciplinary learning beyond traditional classroom education.",
    bullets: [
      "Selected to attend on a full scholarship",
      "Worked alongside motivated students and engaged in advanced academic discussions",
      "Explored interdisciplinary learning beyond the traditional classroom",
    ],
    tags: ["Scholarship", "Interdisciplinary Learning", "Academics"],
    featured: true,
  },
  {
    slug: "genwise-summer-programme",
    role: "Participant — Genwise Summer Programme",
    org: "Manipal University",
    logo: "",
    location: "",
    dates: "2024 & 2025",
    meta: "2024 & 2025 ·",
    badge: "Summer Programme",
    desc: "Participated in the Genwise Summer Programme in two consecutive years, exploring academic concepts beyond the school curriculum while interacting with students and mentors from diverse backgrounds.",
    bullets: [
      "Encouraged collaborative learning and strengthened interest in mathematics and problem-solving",
      "Interacted with students and mentors from diverse backgrounds",
    ],
    tags: ["Mathematics", "Collaboration", "Problem Solving"],
    featured: true,
  },
];

/* ---- Projects (Research & Projects) ---- */

export const PROJECTS = [];

/* ---- Achievements ---- */

export const AWARDS = [
  {
    icon: "📊",
    title: "Scored 1360/1440 — PSAT",
    meta: "Standardised Test",
    detail: "Scored 1360 out of 1440 on the PSAT, demonstrating strong quantitative reasoning and academic readiness.",
    link: "",
    featured: true,
  },
  {
    icon: "🎓",
    title: "Full Scholarship — Lodha Genius Programme",
    meta: "Ashoka University · Summer 2026",
    detail: "Selected to attend the Lodha Genius Programme on a full scholarship.",
    link: "",
    featured: true,
  },
  {
    icon: "🧮",
    title: "AMC 8",
    meta: "Mathematics Competition · International",
    detail: "Participated in the AMC 8, strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🧮",
    title: "AMC 10A",
    meta: "Mathematics Competition · International",
    detail: "Participated in the AMC 10A, strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🧮",
    title: "AMC 10B",
    meta: "Mathematics Competition · International",
    detail: "Participated in the AMC 10B, strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🇸🇬",
    title: "Singapore Mathematics Challenge (SMC)",
    meta: "Mathematics Competition · International",
    detail: "Participated in the Singapore Mathematics Challenge (SMC), strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🧮",
    title: "SASMO",
    meta: "Mathematics Competition · International",
    detail: "Participated in SASMO, strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🌏",
    title: "Asian Mathematics Olympiad (AMO)",
    meta: "Mathematics Olympiad · International",
    detail: "Participated in the Asian Mathematics Olympiad (AMO), strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🧮",
    title: "Copernicus Mathematics Competition",
    meta: "Mathematics Competition · International",
    detail: "Participated in the Copernicus Mathematics Competition, strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🌐",
    title: "International Mathematics Olympiad (IMO)",
    meta: "Mathematics Olympiad · International",
    detail: "Participated in the International Mathematics Olympiad (IMO), strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🧮",
    title: "Mustang Mathematics Competition",
    meta: "Mathematics Competition · International",
    detail: "Participated in the Mustang Mathematics Competition, strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🌐",
    title: "International Youth Mathematics Challenge (IYMC)",
    meta: "Mathematics Competition · International",
    detail: "Participated in the International Youth Mathematics Challenge (IYMC), strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "🧮",
    title: "Ei ASSET",
    meta: "Assessment · National / International",
    detail: "Participated in Ei ASSET, strengthening logical reasoning, mathematical intuition and perseverance while solving unfamiliar problems.",
    link: "",
    featured: false,
  },
  {
    icon: "💯",
    title: "Perfect Score (50/50) — Mathematics, Science, English & EFL",
    meta: "Academics",
    detail: "Achieved a perfect score of 50/50 in Mathematics, Science, English and English as a First Language (EFL).",
    link: "",
    featured: true,
  },
  {
    icon: "🏅",
    title: "School Topper — Grade 8 Checkpoint Examination",
    meta: "Fravashi International Academy · Grade 8",
    detail: "Ranked first in the school in the Grade 8 Checkpoint Examination.",
    link: "",
    featured: false,
  },
  {
    icon: "🏅",
    title: "School Topper — Grade 5",
    meta: "Academics · Grade 5",
    detail: "Ranked first in the school in Grade 5.",
    link: "",
    featured: false,
  },
  {
    icon: "🎸",
    title: "Distinction — Trinity College London, Acoustic Guitar (Grade 3)",
    meta: "Music · Theory & Practical",
    detail: "Completed Trinity College London Theory and Practical examinations up to Grade 3 on the acoustic guitar, earning Distinction.",
    link: "",
    featured: false,
  },
];

/* ---- Areas of Interest ("What I'm Curious About") ---- */

export const ARTICLES = [
  {
    title: "Mathematics",
    outlet: "How can mathematical reasoning be applied to solve complex real-world problems and engineering challenges?",
    link: "",
  },
  {
    title: "Mechanical Engineering",
    outlet: "How do mathematical principles translate into the design and development of machines, structures, and innovative technologies?",
    link: "",
  },
  {
    title: "Technology & Design",
    outlet: "How can emerging technologies such as 3D printing improve the way products are designed and manufactured?",
    link: "",
  },
];

/* ---- Volunteering & community service ---- */

export const VOLUNTEER = {
  stats: [],
  orgs: [],
};

/* ---- Beyond Academics / Activities (renders on the /sports route) ---- */

export const SPORTS = [
  {
    icon: "🎸",
    name: "Acoustic Guitar",
    desc: "I have been learning the acoustic guitar for the past four years and have completed Trinity College London Theory and Practical Examinations up to Grade 3, earning Distinction. Music has helped me develop patience, discipline, and creativity alongside my academic pursuits.",
  },
  {
    icon: "📚",
    name: "Reading",
    desc: "Reading allows me to continuously explore new ideas and broaden my understanding beyond the classroom.",
  },
  {
    icon: "♟️",
    name: "Chess",
    desc: "Playing chess has strengthened my strategic thinking, decision-making, and ability to approach challenges logically.",
  },
  {
    icon: "🧩",
    name: "Speedcubing",
    desc: "I enjoy solving twisty puzzles, including the 3×3, 4×4, Mirror Cube and Skewb. My best time on the 3×3 is 35 seconds. Cubing sharpens my pattern recognition, speed and persistence when a solution isn't obvious.",
  },
  {
    icon: "🧠",
    name: "Mental Mathematics",
    desc: "I enjoy practising mental mathematics techniques that improve speed, numerical accuracy, and computational efficiency.",
  },
  {
    icon: "🖨️",
    name: "3D Printing",
    desc: "I am interested in learning how design and engineering come together through 3D printing and enjoy exploring its applications in solving practical problems.",
  },
];

/* ---- Skills ---- */

export const SKILLS = [
  {
    group: "Academic Strengths",
    items: ["Mathematics", "Mental Mathematics", "Physics"],
  },
  {
    group: "Core Strengths",
    items: ["Logical Reasoning", "Problem Solving", "Strategic Thinking", "Decision-Making", "Perseverance"],
  },
  {
    group: "Interests",
    items: ["Mechanical Engineering", "3D Printing", "Speedcubing", "Chess", "Acoustic Guitar", "Reading"],
  },
];

/* ---- Photo gallery (Home page) ----
   HOW TO ADD IMAGES
   1. Copy the image file into  public/images/
   2. Add a line below:  { src: "/images/<filename>", caption: "..." }
   The path works exactly like PROFILE.aboutPhoto ("/photo.png" = public/photo.png).
   Optional: alt (screen-reader text; defaults to the caption).
   Files that are missing are hidden automatically, so the filenames below are
   placeholders — rename them to match your real files and edit the captions.

   The same { src, caption } objects can also be added as an  images: [ ... ]
   array on any item in EXPERIENCE (shown on its detail page), PROJECTS or
   SPORTS (shown as small thumbnails inside the card). */

export const GALLERY = [
  { src: "/images/asset.jpg", caption: "" },
  { src: "/images/advance2.jpg", caption: "" },
  { src: "/images/apex.jpg", caption: "" },
  { src: "/images/cea.jpg", caption: "" },
  { src: "/images/chrome.jpg", caption: "" },
  { src: "/images/chrome2.jpg", caption: "" },
  { src: "/images/chrome3.jpg", caption: "" },
  { src: "/images/chrome4.jpg", caption: "" },
  { src: "/images/cpc.jpg", caption: "" },
  { src: "/images/ea.jpg", caption: "" },
  { src: "/images/ei.jpg", caption: "" },
  { src: "/images/ei2.jpg", caption: "" },
  { src: "/images/ei3.jpg", caption: "" },
  { src: "/images/fic.jpg", caption: "" },
  { src: "/images/fic2.jpg", caption: "" },
  { src: "/images/fic3.jpg", caption: "" },
  { src: "/images/gelosa.jpg", caption: "" },
  { src: "/images/gk1.jpg", caption: "" },
  { src: "/images/gk2.jpg", caption: "" },
  { src: "/images/gk3.jpg", caption: "" },
  { src: "/images/gw.jpg", caption: "" },
  { src: "/images/gw2.jpg", caption: "" },
  { src: "/images/gw3.jpg", caption: "" },
  { src: "/images/gw4.jpg", caption: "" },
  { src: "/images/hbbc.jpg", caption: "" },
  { src: "/images/hc.jpg", caption: "" },
  { src: "/images/hcp.jpg", caption: "" },
  { src: "/images/hcp2.jpg", caption: "" },
  { src: "/images/hcp3.jpg", caption: "" },
  { src: "/images/hm.jpg", caption: "" },
  { src: "/images/iymc.jpg", caption: "" },
  { src: "/images/ket.jpg", caption: "" },
  { src: "/images/maa.jpg", caption: "" },
  { src: "/images/mail.jpg", caption: "" },
  { src: "/images/pet.jpg", caption: "" },
  { src: "/images/sasmo.jpg", caption: "" },
  { src: "/images/shotokan.jpg", caption: "" },
  { src: "/images/shotokan2.jpg", caption: "" },
  { src: "/images/shotokan3.jpg", caption: "" },
  { src: "/images/siu.jpg", caption: "" },
  { src: "/images/story.jpg", caption: "" },
  { src: "/images/trinity.jpg", caption: "" },
  { src: "/images/trinity2.jpg", caption: "" },
  { src: "/images/vgmp.jpg", caption: "" },
  { src: "/images/vma.jpg", caption: "" },
  { src: "/images/mail.jpg", caption: "" },
  { src: "/images/vvfp.jpg", caption: "" },
  { src: "/images/wbo.jpg", caption: "" },
  { src: "/images/wmsc.jpg", caption: "" },
  { src: "/images/wmso.jpg", caption: "" },
  { src: "/images/yt.jpg", caption: "" },
  { src: "/images/yt2.jpg", caption: "" },

];

/* ---- Education ---- */

export const EDUCATION = [
  {
    school: "Fravashi International Academy",
    location: "Nashik, India",
    level: "Grade 9",
    dates: "Class of 2034",
    gpa: "",
    coursework: [
      "Mathematics",
      "Physics",
      "Mechanical Engineering (Academic Interest)",
    ],
  },
];

export const TEST_SCORES = [
  {
    exam: "PSAT",
    date: "",
    breakdown: [
      { label: "Total Score", value: "1360 / 1440" },
    ],
  },
  {
    exam: "Academic Excellence",
    date: "Grade 5 – Grade 8",
    breakdown: [
      { label: "School Topper — Grade 5", value: "1st" },
      { label: "School Topper — Grade 8 Checkpoint Examination", value: "1st" },
      { label: "Mathematics, Science, English & EFL", value: "50 / 50" },
    ],
  },
];

export const FOOTER_NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work Experience", to: "/work" },
  { label: "Areas of Interest", to: "/publications" },
  { label: "Achievements", to: "/awards" },
  { label: "Beyond Academics", to: "/sports" },
];

export const FOOTER_PROFILES = [
  { label: "LinkedIn", href: PROFILE.socials.linkedin },
];
