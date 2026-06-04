window.portfolioData = {};

window.portfolioData.profile = {
  initials: "AS",
  name: "Anusree S",
  role: "Electronics & Communication Engineering Fresher",
  email: "anuspeaks29@gmail.com",
  phone: "+918111033092",
  phoneDisplay: "+91 8111033092",
  location: "Coimbatore, Tamilnadu",
  profileImage: "./assets/anusree-profile.jpeg",
  resumeUrl: "./public/ANUSREE Resume.docx",
  links: {
    linkedIn: "https://www.linkedin.com/in/anusreesrinivasan",
    github: "https://github.com/AnusreeSrinivasan",
  },
  summary:
    "Driven ECE student with strong problem-solving skills, quick adaptability, and hands-on academic exposure to AIoT, embedded systems, networking fundamentals, SQL, and Python-based technical projects.",
};

window.portfolioData.navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

window.portfolioData.projects = [
  {
    title: "AIoT-based Multimodal Neonatal Monitoring System",
    year: "03/2026",
    tag: "Raspberry Pi + AI Models",
    accent: "cyan",
    details:
      "Developed a Raspberry Pi-based system integrating cry detection, ECG monitoring, and skin tone analysis using CNN/CRNN models for real-time infant health assessment with unified output display and alert support.",
    tools: ["Raspberry Pi", "CNN/CRNN", "ECG", "Signal Processing"],
  },
  {
    title: "Intelligent Matrix Light Adaptation System",
    year: "05/2025",
    tag: "Sensor Automation",
    accent: "green",
    details:
      "Developed an adaptive lighting system using sensor-based automation to improve road safety, with simulated control logic using Linux and Embedded C exposure.",
    tools: ["Embedded C", "Linux", "Sensors", "System Testing"],
  },
  {
    title: "Solar Floor Cleaner Robot",
    year: "06/2024",
    tag: "Autonomous Robot",
    accent: "amber",
    details:
      "Built a solar-powered autonomous cleaning robot with solar energy harvesting, power-efficient design, C-based control logic, resource optimization, and automated task behavior.",
    tools: ["C Programming", "Solar Power", "Automation", "Monitoring"],
  },
  {
    title: "LiFi / Light Fidelity Technology",
    year: "02/2023",
    tag: "Secure Light Communication",
    accent: "cyan",
    details:
      "Developed a wireless data communication concept using light for secure transmission, simulated data flow and integrity checks using Python, and explored secure communication protocol ideas.",
    tools: ["Python", "LiFi", "Data Integrity", "Networking"],
  },
];

window.portfolioData.skillGroups = [
  { title: "Programming", items: ["C Programming", "Python Programming", "SQL"] },
  { title: "Communication Systems", items: ["Networking Fundamentals", "Radar Exposure", "Radio Technologies"] },
  { title: "Embedded & AIoT", items: ["Raspberry Pi", "Sensor Interfacing", "Embedded C Exposure"] },
  { title: "Engineering Strengths", items: ["Problem Solving", "Task Management", "System Monitoring"] },
  { title: "Professional Skills", items: ["Communication", "Leadership", "Adaptability", "Time Management"] },
];

window.portfolioData.timeline = [
  {
    date: "2022-2026",
    title: "B.E. Electronics and Communication Engineering",
    detail: "Dr. N.G.P Institute of Technology, CGPA 7.98.",
    type: "education",
  },
  {
    date: "07/2024-08/2024",
    title: "Intern - Airports Authority of India",
    detail:
      "Gained exposure to communication and navigation systems, including radar and radio technologies, while observing technical operations, monitoring, and control procedures.",
    type: "internship",
  },
  {
    date: "2022",
    title: "Higher Secondary Certificate",
    detail: "Nirmala Matha Convent Matriculation Higher Secondary School, Coimbatore. HSC: 75%.",
    type: "education",
  },
  {
    date: "2020",
    title: "Secondary School Leaving Certificate",
    detail: "Nirmala Matha Convent Matriculation Higher Secondary School, Coimbatore. SSLC: 91.2%.",
    type: "education",
  },
];

window.portfolioData.certifications = [
  "Problem Solving with C & C++",
  "Social Innovation in Industry 4.0, NPTEL - Grade Elite",
  "The Internet of Things - KRISHTEC Hands-On",
  "Basics of Python - Infosys Springboard",
];

window.portfolioData.highlights = {
  internship: {
    image: "./assets/aai-internship.jpg",
    title: "Airports Authority of India, Coimbatore",
    label: "Internship visual",
    caption:
      "A technical exposure moment from the AAI internship, connecting classroom ECE concepts with real communication and navigation infrastructure.",
  },
  achievement: {
    image: "./assets/hackathon-winner.jpeg",
    title: "Hackathon Winner",
    label: "Achievement visual",
    caption:
      "Secured second place as a team in a 24-hour hackathon, earning a Rs. 3000 cash prize for an innovative solution.",
  },
};

window.portfolioData.achievements = [
  "Leadership & Event Coordination: led a project presentation event with 25+ teams.",
  "Hackathon Winner: secured second place in a 24-hour hackathon with a Rs. 3000 team cash prize.",
];
