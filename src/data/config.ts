const config = {
  title: "Chirag Singh",
  description: {
    long: "Cybersecurity enthusiast with a strong interest in ethical hacking, cybersecurity, AI, and security technologies.",
    short:
      "Chirag Singh — Cybersecurity enthusiast portfolio.",
  },
  keywords: [
    "Chirag Singh",
    "portfolio",
    "cybersecurity enthusiast",
    "ethical hacker",
    "security researcher",
    "AI",
    "penetration testing",
    "digital forensics",
    "TypeScript",
    "MongoDB",
    "MERN Stack",
    "Laravel",
    "WebRTC",
    "Socket.io",
  ],
  author: "Chirag Singh",
  email: "grepchiragsingh7@gmail.com",
  site: "https://github.com/initchirag",
  resumeUrl: "/Chirag_Singh_Resume.pdf",

  // for github stars button
  githubUsername: "initchirag",
  githubRepo: "portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/beingchiragsingh/",
    github: "https://github.com/initchirag",
  },
};
export { config };
