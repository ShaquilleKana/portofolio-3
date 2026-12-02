export type ExperiencePhoto = {
  image: string;
  imageWidth: number;
  imageHeight: number;
  position: { x: number; y: number };
  rotation: number;
  width: number;
};

export type Experience = {
  id: string;
  organization: string;
  position: string;
  period: string;
  description: string;
  photos: ExperiencePhoto[];
};

// Photo coordinates and widths are percentages of the scrapbook stage.
export const experiences: Experience[] = [
  {
    id: "pgn",
    organization: "PT Perusahaan Gas Negara (PGN)",
    position: "ICT Intern",
    period: "January 2025 – February 2025",
    description: "Contributed to the development of GasNir, a souvenir request management system, using Laravel and MySQL. Implemented role-based access control to support a structured request and approval process.",
    photos: [
      { image: "/images/Experience/PGN/20250218_124801.jpg", imageWidth: 4032, imageHeight: 3024, position: { x: 4, y: 19 }, rotation: -7, width: 30 },
      { image: "/images/Experience/PGN/IMG_4650.JPG", imageWidth: 4032, imageHeight: 3024, position: { x: 68, y: 20 }, rotation: 5, width: 29 },
      { image: "/images/Experience/PGN/IMG_5088.JPG", imageWidth: 4032, imageHeight: 2268, position: { x: 70, y: 60 }, rotation: -6, width: 29 },
      { image: "/images/Experience/PGN/WhatsApp Image 2026-12-02 at 14.18.22.jpeg", imageWidth: 2268, imageHeight: 4032, position: { x: 6, y: 55 }, rotation: 5, width: 22 },
    ],
  },
  {
    id: "hmif",
    organization: "Himpunan Mahasiswa Informatika UNDIP",
    position: "President",
    period: "February 2024 – January 2025",
    description: "Led a team of 91 members and coordinated more than 42 programs, fostering collaboration, organizational growth, and effective execution of initiatives.",
    photos: [
      { image: "/images/Experience/HMIF/IMG-20240816-WA0037.jpg", imageWidth: 4032, imageHeight: 2268, position: { x: 4, y: 10 }, rotation: -7, width: 30 },
      { image: "/images/Experience/HMIF/DSC01595.JPG", imageWidth: 6000, imageHeight: 3376, position: { x: 68, y: 10 }, rotation: 6, width: 29 },
      { image: "/images/Experience/HMIF/DSC00043.JPG", imageWidth: 6000, imageHeight: 4000, position: { x: 68, y: 67 }, rotation: -5, width: 30 },
      { image: "/images/Experience/HMIF/RRD03234.JPG", imageWidth: 6000, imageHeight: 3376, position: { x: 68, y: 40 }, rotation: 2, width: 30 },
      { image: "/images/Experience/HMIF/fungsio-display.jpg", imageWidth: 1440, imageHeight: 1800, position: { x: 8, y: 38 }, rotation: 2, width: 20 },
      { image: "/images/Experience/HMIF/IMG-20240915-WA0027.jpg", imageWidth: 4032, imageHeight: 3024, position: { x: 4, y: 68 }, rotation: 1, width: 29 },
    ],
  },
  {
    id: "ikmr",
    organization: "Ikatan Keluarga Mahasiswa Riau UNDIP",
    position: "Vice Manager of Social Division",
    period: "March 2024 – December 2025",
    description: "Supported the coordination of social initiatives and community activities, helping strengthen engagement and collaboration among Riau students at UNDIP.",
    photos: [
      { image: "/images/Experience/IKMR/1704864025076.jpg", imageWidth: 4032, imageHeight: 3024, position: { x: 4, y: 19 }, rotation: -7, width: 30 },
      { image: "/images/Experience/IKMR/1705031057518.jpg", imageWidth: 2592, imageHeight: 1728, position: { x: 68, y: 19 }, rotation: 5, width: 29 },
      { image: "/images/Experience/IKMR/1734195651736.jpg", imageWidth: 1477, imageHeight: 1108, position: { x: 6, y: 65 }, rotation: 4, width: 29 },
      { image: "/images/Experience/IKMR/20240129_080005.jpg", imageWidth: 4032, imageHeight: 3024, position: { x: 68, y: 50 }, rotation: -5, width: 30 },
    ],
  },
  {
    id: "kkn",
    organization: "Community Service Program — West Semarang",
    position: "WebGIS Developer",
    period: "January 2026 – February 2026",
    description: "Developed a disaster mitigation WebGIS for West Semarang using Next.js and React, integrating geospatial data to visualize disaster-prone areas and support community awareness.",
    photos: [
      { image: "/images/Experience/KKN/KKN 1.jpeg", imageWidth: 3120, imageHeight: 4160, position: { x: 5, y: 14 }, rotation: -6, width: 24 },
      { image: "/images/Experience/KKN/KKN 2.jpeg", imageWidth: 3120, imageHeight: 4160, position: { x: 70, y: 14 }, rotation: 5, width: 24 },
      { image: "/images/Experience/KKN/KKN 3.jpeg", imageWidth: 4160, imageHeight: 3120, position: { x: 6, y: 63 }, rotation: 4, width: 29 },
      { image: "/images/Experience/KKN/KKN 4.jpeg", imageWidth: 1280, imageHeight: 960, position: { x: 68, y: 63 }, rotation: -5, width: 30 },
    ],
  },
];
