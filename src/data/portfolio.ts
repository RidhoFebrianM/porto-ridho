// Semua konten website ada di file ini. Edit di sini, komponen tidak perlu disentuh.
// Ikon skill diimpor dari react-icons (https://react-icons.github.io/react-icons) — tambah import baru kalau perlu.
import type { IconType } from "react-icons";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiLaravel,
  SiFlutter,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiFigma,
  SiTensorflow,
} from "react-icons/si";

export type SkillCategory =
  | "Programming"
  | "Frontend"
  | "Backend"
  | "Mobile"
  | "Database"
  | "Tools"
  | "AI";

export type Skill = { name: string; category: SkillCategory; icon: IconType; color: string }; // color = warna keycap

export type Project = {
  slug: string; // dipakai untuk URL /projects/[slug]
  title: string;
  category: string;
  description: string;
  longDescription: string; // tampil di halaman detail
  tech: string[];
  image: string; // path di /public
  github?: string;
  demo?: string;
};

export type Experience = {
  period: string;
  role: string;
  org: string;
  description: string;
  tags: string[];
};

export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  image: string;
};

export const profile = {
  name: "Ridho Febrian", // TODO: ganti dengan nama lengkap
  nickname: "Ridho", // dipakai untuk logo "Ridho."
  roles: ["Informatics Engineering Student", "Web Developer"], // role/tagline (berganti otomatis di hero)
  description:
    // TODO: deskripsi singkat 2–3 kalimat
    "I build clean, fast, and accessible web experiences. Currently studying Informatics Engineering and exploring the intersection of design, data, and engineering.",
  about: [
    // TODO: cerita singkat untuk section About (tiap item = satu paragraf)
    "Hi! I'm a student who enjoys turning ideas into working products. I started with small web projects and grew into building full-stack applications.",
    "Outside of code, I like learning about UI design, data, and how technology can solve everyday problems.",
  ],
  cv: "/cv/cv.pdf",
  photo: "/images/ridho-cutout.png", // foto hero, PNG tanpa latar (transparan). Ganti foto = ganti nama file juga, biar cache browser tidak menampilkan yang lama
  siteUrl: "https://porto-ridho-silk.vercel.app",
  copyrightYear: 2026,
};

export const contact = {
  email: "your.email@example.com", // TODO
  github: "https://github.com/RidhoFebrianM", // TODO: cek
  linkedin: "https://www.linkedin.com/in/username", // TODO
  instagram: "https://www.instagram.com/username", // TODO
};

export const education = [
  { school: "Universitas Lancang Kuning", major: "Teknik Informatika — Fakultas Ilmu Komputer", period: "2024 — Present" },
  { school: "High School Name", major: "Science", period: "2021 — 2024" }, // TODO: isi SMA/SMK
];

export const interests = [
  // TODO
  "Web Development",
  "UI/UX Design",
  "Data Analysis",
  "Machine Learning",
  "Open Source",
];

export const skills: Skill[] = [
  // TODO: sesuaikan skill dan kategorinya
  { name: "Python", category: "Programming", icon: SiPython, color: "#3776AB" },
  { name: "JavaScript", category: "Programming", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", category: "Programming", icon: SiTypescript, color: "#3178C6" },
  { name: "React", category: "Frontend", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", category: "Frontend", icon: SiNextdotjs, color: "#262626" },
  { name: "Tailwind CSS", category: "Frontend", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", category: "Backend", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Laravel", category: "Backend", icon: SiLaravel, color: "#FF2D20" },
  { name: "Flutter", category: "Mobile", icon: SiFlutter, color: "#02569B" },
  { name: "MySQL", category: "Database", icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", category: "Database", icon: SiPostgresql, color: "#336791" },
  { name: "Git", category: "Tools", icon: SiGit, color: "#F05032" },
  { name: "Figma", category: "Tools", icon: SiFigma, color: "#A259FF" },
  { name: "TensorFlow", category: "AI", icon: SiTensorflow, color: "#FF6F00" },
];

export const projects: Project[] = [
  // Thumbnail di /public/images/projects/. Repo ketiganya private, jadi tidak ada link "Code".
  {
    slug: "digitory",
    title: "DIGITORY",
    category: "Web App · Dashboard",
    description:
      "Equipment monitoring dashboard for PLN Indonesia Power: running hours, bearing usage, alarms, and maintenance history in one place.",
    longDescription:
      "DIGITORY (Digitalisasi Riwayat Perbaikan Equipment) digitizes how machine condition and repair history are recorded at a power plant. Operators log START/STOP sessions and manual temperature and vibration readings; the system tracks running hours, bearing usage against its 8,000-hour limit, and the 6-pair turbine rotation schedule. Alarms fire automatically at warning and critical thresholds, maintenance moves from scheduled to done with full history, and every action is written to an audit log. Reports export to CSV, Excel, and PDF. Role-based access (admin, maintenance, operator) uses JWT cookies with CSRF protection, and the layout is mobile-first with a bottom navigation for use on the plant floor.",
    tech: ["React", "Vite", "Tailwind CSS", "Express", "SQLite", "Recharts"],
    image: "/images/projects/digitory.jpg",
    demo: "https://bearing-monitoring-ashen.vercel.app",
  },
  {
    slug: "simantap",
    title: "SIMANTAP",
    category: "Web App",
    description:
      "Material inventory system for PLN Indonesia Power UBP Kepulauan Riau, from field report to accounting validation and management approval.",
    longDescription:
      "SIMANTAP (Sistem Inventarisasi Material Terintegrasi Akuntansi & Pemeliharaan) records idle and damaged material straight from the field and moves it through a clear approval flow: Operator, then Accounting validation, then Management approval, then Execution. It is a mobile-first web app with a card-grid interface, photo uploads, role-based menus, and Excel/PDF exports. Built as a pnpm monorepo with a shared package for enums, status flow, and validation schemas so the web app and API never disagree, and deployed on Vercel with PostgreSQL (Neon) and private Blob storage.",
    tech: ["React", "Vite", "Tailwind CSS", "Hono", "Prisma", "PostgreSQL"],
    image: "/images/projects/simantap.jpg",
    demo: "https://simantap-ubpkepri.vercel.app",
  },
  {
    slug: "spark",
    title: "SPARK",
    category: "Mobile App · PWA",
    description:
      "Meeting room booking app for PT PLN Indonesia Power UBP Kepri, used in production by employees since October 2026.",
    longDescription:
      "SPARK (Sistem Pemesanan Area Rapat Kepri) lets employees check room availability, book a meeting through an 8-step form (participants, room, layout, multimedia, catering, guest pickup), and track approvals. Admins approve or reject requests, manage rooms and accounts, and download usage reports. The database prevents double bookings even when many people book at once. Extra features include QR attendance for guests without accounts (with a PDF attendance sheet), business-trip requests, in-app and Web Push notifications, and installation as a PWA. Built with Flutter and Supabase (PostgreSQL, row-level security, Edge Functions).",
    tech: ["Flutter", "Dart", "Supabase", "PostgreSQL", "PWA"],
    image: "/images/projects/spark.jpg",
    demo: "https://spark-ubp-kepri.vercel.app",
  },
];

export const experiences: Experience[] = [
  // TODO: isi pengalaman (urut dari terbaru)
  {
    period: "2025 — Present",
    role: "Web Developer Intern",
    org: "Company Name",
    description: "What you built, what you learned, and the impact you made.",
    tags: ["Next.js", "TypeScript"],
  },
  {
    period: "2024 — 2025",
    role: "Organization Member",
    org: "Student Organization",
    description: "Your responsibilities and achievements.",
    tags: ["Leadership", "Event"],
  },
  {
    period: "2024",
    role: "Started University",
    org: "Universitas Lancang Kuning",
    description: "Began studying Informatics Engineering at the Faculty of Computer Science.",
    tags: ["Education"],
  },
];

export const certificates: Certificate[] = [
  // TODO: ganti dengan sertifikat asli. Taruh gambar di /public/images/certificates/
  { title: "Certificate One", issuer: "Issuer", year: "2025", image: "/images/certificates/cert-1.jpg" },
  { title: "Certificate Two", issuer: "Issuer", year: "2024", image: "/images/certificates/cert-2.jpg" },
  { title: "Certificate Three", issuer: "Issuer", year: "2024", image: "/images/certificates/cert-3.jpg" },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];
