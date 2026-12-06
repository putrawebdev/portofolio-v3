// Seluruh konten disalin apa adanya dari website lama (index.html).
// Jangan ubah substansi; ubah hanya tampilan di komponen.

export const profile = {
  brand: ['putraaa', 'ctr_'],
  name: 'Daka Agung Putra',
  shortName: 'Daka',
  greeting: 'Halo, Welcome! 👋',
  intro:
    'A 16-year-old Web Developer and IT student from SMK Metland Cibitung, blending coding skills with strong leadership as an Event MC and Student Council Secretary.',
  roles: ['Web Developer', 'IT Student', 'Event MC', 'Student Council Secretary'],
  contactHeadline: 'Contact for Discussion and Collaboration !',
  copyright: '© 2026 Daka Agung Putra',
}

export const socials = [
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/putraaactr_', handle: '@putraaactr_' },
  { id: 'tiktok', label: 'TikTok', href: 'https://tiktok.com/@iyaadehapaaja', handle: '@iyaadehapaaja' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/putrawebdev', handle: 'putrawebdev' },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'portfolio', label: 'Projects' },
]

export const skills = [
  {
    icon: 'code',
    title: 'Web & App Dev',
    text: 'Berpengalaman menangani proyek website kompleks. Menguasai HTML, CSS, Tailwind, PHP Native, Laravel.',
    tags: ['HTML', 'CSS', 'Tailwind', 'PHP Native', 'Laravel'],
  },
  {
    icon: 'mic',
    title: 'Public Speaking',
    text: 'Dipercaya sebagai Master of Ceremony (MC) di berbagai acara besar sekolah seperti METFEST, Metschoorama.',
    tags: ['MC', 'METFEST', 'Metschoorama'],
  },
  {
    icon: 'users',
    title: 'Leadership & Bisnis',
    text: 'Menjabat Sekretaris INTI OSIS, Ketua Ekskul Seni, pengelola bisnis Kova Corner, dan Ketua Pelaksana berbagai acara.',
    tags: ['Sekretaris INTI OSIS', 'Ketua Ekskul Seni', 'Kova Corner', 'Ketua Pelaksana'],
  },
]

export const achievements = [
  {
    title: 'Delegasi Nasional & Best Social Media',
    detail: 'National Excellent Student Summit (NESS) 2026 - Universitas Indonesia',
    year: '2026',
    featured: true,
  },
  {
    title: 'Delegasi Nasional FCP 2026',
    detail: 'Festival Cipta Prestasi 2026 - Balai Kota Tangerang Selatan',
    year: '2026',
    featured: true,
  },
  {
    title: 'Mewakili Sekolah di Tingkat Provinsi',
    detail: 'Festival Olahraga Tradisional 2025 Jawa Barat & ISC President University',
    year: '2025',
  },
  {
    title: 'Pramuka Penggalang Garuda',
    detail: 'Tingkat Kabupaten Bekasi Tahun 2024',
    year: '2024',
  },
]

export const organizations = [
  {
    icon: 'pen',
    title: 'Sekretaris INTI OSIS & Event',
    text: 'Menangani ratusan surat menyurat (SMP se-Kab. Bekasi). Sekretaris untuk Metschoorama & METFEST.',
  },
  {
    icon: 'theater',
    title: 'Ketua Ekskul Seni Pertunjukan',
    text: 'Mengelola penampilan paduan suara, tari tradisional, dan modern dance.',
  },
  {
    icon: 'star',
    title: 'Duta Pesona Indonesia',
    text: 'Mempromosikan destinasi wisata di Indonesia, dengan membuat konten menarik.',
  },
]

export const certificatesIntro =
  'Sertifikat pelatihan, kompetensi, dan penghargaan resmi yang telah saya peroleh.'

export const certificates = [
  {
    title: 'Webinar SinauCoding',
    text: 'Sertifikat resmi Webinar Pengenalan FullStack Web Developer (Format PDF).',
    year: '2026',
    file: '/Sertifikat/SinauCoding.pdf',
    thumb: '/certs/sinaucoding.webp',
  },
  {
    title: 'Webinar Coding Studio',
    text: 'Sertifikat resmi Webinar Belajar coding dari 0 (Format PDF).',
    year: '2026',
    file: '/Sertifikat/CodingStudio.pdf',
    thumb: '/certs/codingstudio.webp',
  },
  {
    title: 'Dicoding Financial Literacy',
    text: 'Sertifikat resmi Dicoding Financial Literacy (Format PDF).',
    year: '2026',
    file: '/Sertifikat/sertifikat_Finance.pdf',
    thumb: '/certs/finance.webp',
  },
  {
    title: 'Dicoding "Dasar Pemrograman WEB"',
    text: 'Sertifikat resmi Dicoding Dasar Pemrograman WEB (Format PDF).',
    year: '2026',
    file: '/Sertifikat/sertifikat_web.pdf',
    thumb: '/certs/web.webp',
  },
  {
    title: 'Penghargaan The Best Behaviour',
    text: 'Sertifikat resmi Penghargaan The Best Behaviour (Format PDF).',
    year: '2026',
    file: '/Sertifikat/FEC Certf.pdf',
    thumb: '/certs/fec.webp',
  },
  {
    title: 'Industrial Smart Challenge (President University)',
    text: 'Sertifikat resmi Industrial Smart Challenge (President University) kompetisi SMK se Jawa Barat (Format PDF).',
    year: '2026',
    file: '/Sertifikat/ISC.jpeg',
    thumb: '/certs/isc.webp',
  },
]

export const projectsIntro = 'Beberapa proyek website kompleks yang telah saya kembangkan.'

// variant = motif visual unik per project (lihat ProjectVisual.jsx)
export const projects = [
  {
    title: "Adit's Shop",
    image: '/projects/adits-shop.webp',
    text: 'A responsive e-commerce web platform featuring dynamic product catalog management and a seamless checkout experience.',
    github: 'https://github.com/putrawebdev/Adit-s-shop/',
    live: 'https://putrawebdev.github.io/Adit-s-shop/',
    variant: 'shop',
  },
  {
    title: 'MSLibrary',
    image: '/projects/mslibrary.webp',
    text: 'A digital library management system built to streamline book circulation, inventory tracking, and borrower administration.',
    github: null,
    live: 'https://putrawebdev.byethost16.com/',
    variant: 'books',
  },
  {
    title: 'PutraJasa',
    image: '/projects/putrajasa.webp',
    text: 'A modern service provider landing page crafted with clean UI/UX design, interactive elements, and optimized performance.',
    github: 'https://github.com/putrawebdev/putra-jasa',
    live: 'https://putrawebdev.github.io/putra-jasa/',
    variant: 'landing',
  },
  {
    title: 'SocialWeb',
    image: '/projects/socialweb.webp',
    text: 'A feature-rich social media web application enabling interactive post sharing, user feeds, and real-time community engagement.',
    github: 'https://github.com/putrawebdev/socialwebdaka',
    live: 'https://putrawebdev.github.io/socialwebdaka/',
    variant: 'social',
  },
  {
    title: 'Portofolio V1',
    image: '/projects/portofolio-v1.webp',
    text: 'The initial iteration of my personal developer portfolio, highlighting early web development projects and technical skills.',
    github: 'https://github.com/putrawebdev/portofoliodaka',
    live: 'https://putrawebdev.github.io/portofoliodaka/',
    variant: 'portfolio',
  },
  {
    title: 'DesaKu & LaDang',
    image: '/projects/ladang.webp',
    text: 'A rural information management system engineered to simplify village data governance, public administration, and local service workflows..',
    github: 'https://github.com/putrawebdev/DesaKu',
    live: null,
    variant: 'village',
  },
  {
    title: 'WR Ramen Website Reservation',
    image: '/projects/wr-ramen.webp',
    text: 'A comprehensive web-based reservation system built for WR Ramen & Steak to digitize their booking process and streamline restaurant operations.',
    github: 'https://github.com/putrawebdev/wr-ramen',
    live: 'https://wr-ramenptr.freedev.app/',
    variant: 'reserve',
  },
  {
    title: 'PILKAOS Digital Platform (E-Voting OSIS)',
    image: '/projects/pilkaos.webp',
    text: 'A secure web-based Student Council Election platform built for PILKAOS at SMPN 5 Cibitung. It digitizes the voting experience, replaces manual counting with instant analytics, and ensures a seamless, paperless election.',
    github: 'https://github.com/putrawebdev/evoting-osis-backend',
    live: 'https://evoting-osis-metland.vercel.app/login',
    variant: 'vote',
  },
  {
    title: 'Golden Ticket',
    image: '/projects/golden-ticket.webp',
    text: 'Full-stack web application designed for managing event delegations, live QR ticket scanning at entry gates, and guest attendance tracking for SMK Metland Cibitung.',
    github: 'https://github.com/putrawebdev/golden-ticket-backend',
    live: 'https://golden-ticket-frontend-eight.vercel.app/',
    variant: 'ticket',
  },
]

export const otherProjects = {
  label: 'Proyek lainnya:',
  items: ['ruzlymerch', 'Sembilansatu', 'Kantin', 'booklist', 'Ninetyoneclass'],
}

/* Ada di folder Sertifikat/ tetapi TIDAK ditampilkan di website lama.
   Tidak ditampilkan di desain baru agar tidak mengarang judul/deskripsi.
   Aktifkan setelah judulnya dikonfirmasi:
   Jamran.pdf, jota-joti-certificate (1).pdf, perakbusi-webinar.pdf, Sertif Garuda.pdf,
   Sertifikat FCP 2026 - Daka Agung Putra.pdf, sertifikat_C.pdf, SK Aktif Pk.pdf, SK garuda.pdf */
