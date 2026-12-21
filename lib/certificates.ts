export type Certificate = {
  id: string;
  title: string;
  date: string;
  issuer?: string;
  image: string;
  verifyHref?: string;
  pdf?: string;
};

export const CERTIFICATES: readonly Certificate[] = [
  {
    id: "full-stack-bootcamp",
    title: "The Complete Full-Stack Web Development Bootcamp",
    date: "Dec 2026",
    issuer: "Udemy",
    image: "/certificates/full-stack-bootcamp.jpg",
    // verifyHref:
    //   "https://drive.google.com/file/d/1awRJA6pIJQ5q8O0Cy9od_mNK1Fxx_SNq/view?usp=sharing",
  },
  {
    id: "javascript-mastery",
    title: "JavaScript Mastery: From Basics to Advanced",
    date: "Jul 2025",
    issuer: "Udemy",
    image: "/certificates/javascript-mastery.png",
  },
  {
    id: "technohacks-internship",
    title: "Web Development Internship Certificate",
    date: "Jun 2025",
    issuer: "Technohacks Edutech",
    image: "/certificates/technohacks-internship.png",
  },
];
