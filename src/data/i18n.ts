import type { Lang } from '@/lib/preferences'

export interface UiCopy {
  nav: {
    home: string
    about: string
    skills: string
    projects: string
    experience: string
    openMenu: string
    mobileNav: string
    mainNav: string
    siteNavDesc: string
    skipToMain: string
    homeAria: string
    downloadCv: string
    switchLang: string
    switchToLight: string
    switchToDark: string
  }
  titles: Record<string, string>
  home: {
    heroSubPrefix: string
    heroSubAnd: string
    viewProjects: string
    downloadCv: string
    interestsAria: string
    profileAlt: string
    featuredEyebrow: string
    featuredTitle: string
    allProjects: string
    skillsEyebrow: string
    skillsTitle: string
    more: string
    experienceEyebrow: string
    experienceTitle: string
  }
  about: {
    title: string
    photoAlt: string
    interestLabel: string
    educationLabel: string
  }
  skills: {
    eyebrow: string
    title: string
    lead: string
  }
  projects: {
    eyebrow: string
    title: string
    lead: string
    viewDetail: string
    techAria: string
    backToProjects: string
    descriptionEyebrow: string
    contributionsEyebrow: string
    noContributions: string
    nextProject: string
  }
  experience: {
    eyebrow: string
    title: string
    orgHeading: string
    certHeading: string
    certGalleryTitle: string
  }
  footer: {
    eyebrow: string
    title: string
    lead: string
    emailMe: string
    backToTop: string
  }
  notFound: {
    title: string
    backHome: string
  }
  lightbox: {
    close: string
    prev: string
    next: string
    viewPrefix: string
  }
}

export const uiCopy: Record<Lang, UiCopy> = {
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      skills: 'Skills',
      projects: 'Proyek',
      experience: 'Pengalaman',
      openMenu: 'Buka menu navigasi',
      mobileNav: 'Navigasi seluler',
      mainNav: 'Navigasi utama',
      siteNavDesc: 'Navigasi situs',
      skipToMain: 'Lewati ke konten utama',
      homeAria: 'Haidar Yahya, ke beranda',
      downloadCv: 'Unduh CV',
      switchLang: 'Ganti bahasa ke English',
      switchToLight: 'Aktifkan mode terang',
      switchToDark: 'Aktifkan mode gelap',
    },
    titles: {
      '/': 'Haidar Yahya | Portofolio',
      '/about': 'Tentang | Haidar Yahya',
      '/skills': 'Skills | Haidar Yahya',
      '/projects': 'Proyek | Haidar Yahya',
      '/experience': 'Pengalaman | Haidar Yahya',
    },
    home: {
      heroSubPrefix: 'Membangun sistem',
      heroSubAnd: 'Automation, &',
      viewProjects: 'Lihat Proyek',
      downloadCv: 'Unduh CV',
      interestsAria: 'Bidang minat',
      profileAlt: 'Foto Profil Haidar Yahya',
      featuredEyebrow: 'Proyek Unggulan',
      featuredTitle: 'Karya & eksplorasi teknis',
      allProjects: 'Semua proyek',
      skillsEyebrow: 'Skills',
      skillsTitle: 'Tools & teknologi',
      more: 'Selengkapnya',
      experienceEyebrow: 'Pengalaman Terbaru',
      experienceTitle: 'Kompetisi & organisasi',
    },
    about: {
      title: 'Tentang Saya',
      photoAlt: 'Foto Haidar Yahya',
      interestLabel: 'Minat bidang: Automation, Machine Learning dan IoT Enthusiast',
      educationLabel: 'Pendidikan',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Tools & teknologi',
      lead: 'Bahasa pemrograman, perangkat lunak, dan platform yang saya gunakan untuk pengembangan sistem, otomasi, dan perancangan antarmuka.',
    },
    projects: {
      eyebrow: 'Proyek',
      title: 'Karya & eksplorasi teknis',
      lead: 'Pilih proyek untuk melihat deskripsi dan kontribusi.',
      viewDetail: 'Lihat detail',
      techAria: 'Teknologi',
      backToProjects: 'Kembali ke proyek',
      descriptionEyebrow: 'Deskripsi',
      contributionsEyebrow: 'Kontribusi & aktivitas',
      noContributions: 'Dokumentasi rinci proyek ini akan segera ditambahkan.',
      nextProject: 'Proyek berikutnya',
    },
    experience: {
      eyebrow: 'Pengalaman',
      title: 'Pengalaman & pencapaian',
      orgHeading: 'Organisasi & Kompetisi',
      certHeading: 'Sertifikasi & Pelatihan',
      certGalleryTitle: 'Sertifikasi & Pelatihan',
    },
    footer: {
      eyebrow: 'Kontak',
      title: 'Mari berkolaborasi.',
      lead: 'Terbuka untuk diskusi proyek dan peluang di bidang Machine Learning, robotika, dan sistem tertanam.',
      emailMe: 'Email Saya',
      backToTop: 'Kembali ke atas',
    },
    notFound: {
      title: 'Halaman tidak ditemukan',
      backHome: 'Kembali ke beranda',
    },
    lightbox: {
      close: 'Tutup dokumentasi',
      prev: 'Foto sebelumnya',
      next: 'Foto berikutnya',
      viewPrefix: 'Lihat',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      openMenu: 'Open navigation menu',
      mobileNav: 'Mobile navigation',
      mainNav: 'Main navigation',
      siteNavDesc: 'Site navigation',
      skipToMain: 'Skip to main content',
      homeAria: 'Haidar Yahya, go to home',
      downloadCv: 'Download CV',
      switchLang: 'Switch language to Indonesian',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
    },
    titles: {
      '/': 'Haidar Yahya | Portfolio',
      '/about': 'About | Haidar Yahya',
      '/skills': 'Skills | Haidar Yahya',
      '/projects': 'Projects | Haidar Yahya',
      '/experience': 'Experience | Haidar Yahya',
    },
    home: {
      heroSubPrefix: 'Building',
      heroSubAnd: 'Automation, &',
      viewProjects: 'View Projects',
      downloadCv: 'Download CV',
      interestsAria: 'Areas of interest',
      profileAlt: 'Haidar Yahya Profile Photo',
      featuredEyebrow: 'Featured Projects',
      featuredTitle: 'Technical works & explorations',
      allProjects: 'All projects',
      skillsEyebrow: 'Skills',
      skillsTitle: 'Tools & technologies',
      more: 'See more',
      experienceEyebrow: 'Recent Experience',
      experienceTitle: 'Competitions & organizations',
    },
    about: {
      title: 'About Me',
      photoAlt: 'Haidar Yahya Photo',
      interestLabel: 'Interests: Automation, Machine Learning & IoT Enthusiast',
      educationLabel: 'Education',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Tools & technologies',
      lead: 'Programming languages, software, and platforms I use for system development, automation, and interface design.',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Technical works & explorations',
      lead: 'Select a project to view its description and contributions.',
      viewDetail: 'View details',
      techAria: 'Technologies',
      backToProjects: 'Back to projects',
      descriptionEyebrow: 'Description',
      contributionsEyebrow: 'Contributions & activities',
      noContributions: 'Detailed documentation for this project will be added soon.',
      nextProject: 'Next project',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Experience & achievements',
      orgHeading: 'Organizations & Competitions',
      certHeading: 'Certifications & Training',
      certGalleryTitle: 'Certifications & Training',
    },
    footer: {
      eyebrow: 'Contact',
      title: "Let's collaborate.",
      lead: 'Open to project discussions and opportunities in Machine Learning, robotics, and embedded systems.',
      emailMe: 'Email Me',
      backToTop: 'Back to top',
    },
    notFound: {
      title: 'Page not found',
      backHome: 'Back to home',
    },
    lightbox: {
      close: 'Close preview',
      prev: 'Previous photo',
      next: 'Next photo',
      viewPrefix: 'View',
    },
  },
}
