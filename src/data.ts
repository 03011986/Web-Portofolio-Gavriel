import { Experience, Education, Certification, Award, Poem, Project } from "./types";

export const BASE_PROFILE = {
  name: "Gavriel Ayatullah Khomaini",
  title: "Information Systems Student & Google Student Ambassador 2026",
  subtitles: [
    "Web Developer in Progress",
    "Creative Writer & Public Speaker",
    "Data Scientist Enthusiast"
  ],
  location: "Jember, Jawa Timur, Indonesia",
  email: "gavrielalkhomaini@gmail.com",
  phone: "088231369082",
  linkedin: "https://www.linkedin.com/in/gavriel-ayatullah-khomaini",
  github: "https://github.com/gavrielalkhomaini", // fallback guess
  summary: `I am Gavriel Ayatullah Khomaini with a background in Information Systems and a growing focus on web development. I am currently building my skills in frontend and backend development, as well as database management, to create structured and functional web applications.

Alongside my technical development, I have strong experience in writing and public speaking through academic and international forums. This background strengthens my ability to communicate ideas clearly, produce well-structured documentation, and present solutions effectively.

I believe that good web development is not only about writing code, but also about understanding user needs, thinking systematically, and communicating clearly.`
};

export const SKILLS = {
  technical: [
    { name: "Web Development", level: 85, category: "Frontend & Backend" },
    { name: "Python Programming", level: 90, category: "Algorithms & Scripting" },
    { name: "Data Science", level: 80, category: "Data Analysis & Visuals" },
    { name: "Database Management", level: 75, category: "SQL & Structured Storage" },
    { name: "Gen AI Integration", level: 80, category: "Azure & Gemini AI" }
  ],
  interpersonal: [
    { name: "Kepemimpinan (Leadership)", level: 95 },
    { name: "Memengaruhi Orang Lain (Influencing Others)", level: 90 },
    { name: "Public Speaking", level: 92 },
    { name: "Creative Writing & Documentation", level: 88 }
  ]
};

export const EXPERIENCES: Experience[] = [
  {
    company: "Google",
    role: "Google Student Ambassador 2026",
    period: "April 2026 - Present",
    location: "Indonesia",
    description: "Selected as a Google Student Ambassador 2026, a program focused on developing student talent in technology and leadership.",
    responsibilities: [
      "Enhancing knowledge and skills in technology and leading community-focused programs.",
      "Contributing to the growth and development of student communities by holding workshops and tech talks.",
      "Sharing knowledge through various initiatives, events, and cross-university collaborations.",
      "Promoting the use of technology to create meaningful impact and bridging Google technologies to student groups."
    ]
  },
  {
    company: "Sip Publishing",
    role: "Writer",
    period: "Oktober 2025 - Oktober 2025",
    location: "Indonesia",
    description: "A cross-country collaborative literary anthology featuring selected writers from Indonesia, Malaysia, and Singapore.",
    responsibilities: [
      "Wrote 2 poems as published literary contributions depicting cultural interactions and modernity.",
      "Collaborated with international writers to strengthen cross-cultural communication and narrative synthesis.",
      "Participated in the full editorial process to meet international publication standards."
    ]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    school: "Universitas Muhammadiyah Jember",
    degree: "Sarjana (Bachelor's Degree)",
    major: "Sistem Informasi (Information Systems)",
    period: "2024 - 2028 (Expected)"
  },
  {
    school: "Madrasah Aliyah Negeri 2 Situbondo",
    degree: "High School Diploma",
    major: "Ilmu Pengetahuan Alam dan Biologi (Natural Sciences & Biology)",
    period: "2021 - 2024"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Algorithm & Data Structures with Python (Gold)",
    issuer: "Coding Platform / Institution",
    icon: "Binary",
    isTech: true
  },
  {
    title: "Membangun Aplikasi Gen AI dengan Microsoft Azure",
    issuer: "Microsoft Azure",
    icon: "Cpu",
    isTech: true
  },
  {
    title: "Belajar Penerapan Data Science dengan Microsoft Fabric",
    issuer: "Dicoding / Microsoft",
    icon: "Database",
    isTech: true
  },
  {
    title: "Advanced Python Certification",
    issuer: "Python Institute / Specialized Course",
    icon: "Terminal",
    isTech: true
  },
  {
    title: "Samsung Innovation Campus – Python Course",
    issuer: "Samsung Electronics",
    icon: "Award",
    isTech: true
  }
];

export const AWARDS: Award[] = [
  {
    title: "1st Place – Essay Category",
    event: "Ahmad Dahlan International Seminar #3",
    year: "2025"
  },
  {
    title: "3rd Place – Male Poetry Reading",
    event: "2025 International Arts Competition",
    year: "2025"
  },
  {
    title: "Keynote Speaker",
    event: "National Student Seminar",
    year: "2026"
  }
];

export const POEMS: Poem[] = [
  {
    title: "Riak dalam Sirkuit (Ripples in Circuits)",
    summary: "Refleksi filosofis tentang hubungan antara logika komputer, kode Python, dan emosi manusia.",
    year: "2025",
    text: `Di balik jajaran logika satu dan nol,
ada rindu yang mengalir tanpa jeda.
Kita menyusun sintaksis, merakit asa,
menyuruh mesin berpikir tentang rasa.

Python menuliskan deret angka-angka,
membelah kompleksitas dalam satu ketukan algoritma.
Namun di sela-sela struktur perulangan yang kaku,
ada sukma manusia yang mencari titik temu.

Bukan sekadar program yang berjalan tegak,
melainkan denyut hati yang diterjemahkan dalam gerak.
Kita adalah perancang masa depan,
menulis baris demi baris, menuju kedamaian.`
  },
  {
    title: "Senja di Jember (Twilight in Jember)",
    summary: "Puisi kolaboratif yang terbit untuk Sip Publishing, mendeskripsikan persimpangan teknologi dan tradisi.",
    year: "2025",
    text: `Angin menderu pelan di pesisir selatan,
membawa kabar dari bukit tembakau yang hijau.
Jember berdiri tenang, di bawah lengkungan mega,
merangkul tradisi sembari melangkah ke era baru.

Anak-anak muda berkumpul dengan gawai di tangan,
menenun masa depan dengan untaian kode dan kolaborasi.
Di sini kita berlayar, menembus batas negara,
membawa kata, mengukir karya nyata bagi sesama.

Melalui layar kecil, kita taklukkan samudera pikiran,
menggabungkan kata-kata indah dengan kekuatan komputasi.
Senja boleh turun perlahan,
namun bara teknologi dan sastra takkan pernah padam.`
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Jember AgriLink Data Science",
    description: "An offline-first analytical dashboard analyzing Jember's agricultural commodity trends, price shifts, and seasonal forecasts using Advanced Python and Pandas. Fully interactive chart outputs.",
    tech: ["Python", "Pandas", "React", "Recharts", "Data Science"],
    category: "Data Science"
  },
  {
    title: "Bakti Desa Information System",
    description: "A secure, beautiful web application designed for Indonesian local village administrations. Helps officers securely issue certificates, manage residents, and request public feedback.",
    tech: ["React.js", "Express", "Tailwind CSS", "PostgreSQL", "Vite"],
    category: "Web"
  },
  {
    title: "SmartDoc GenAI Summarizer",
    description: "An AI-powered document intelligence system designed using Azure OpenAI models and Google Gemini API. Summarizes lengthy business proposals into actionable insights.",
    tech: ["Gemini API", "Python", "Azure OpenAI", "React"],
    category: "AI"
  },
  {
    title: "Poetic Web Experiences",
    description: "An interactive, auditory reading platform featuring soundscapes, customized typography, and motion translations for collaborative international poetry.",
    tech: ["React", "Motion", "Tailwind CSS", "Web Audio API"],
    category: "Web"
  }
];
