
/*
  PERSONAL PORTFOLIO DATA
  Edit this file to update your portfolio content.
*/

export const profile = {
  name: "Your Name",

  role: "Computer Science Student & Aspiring Software Developer",

  location: "Kenya",

  introduction:
    "I am a Computer Science student passionate about software development, problem-solving and building practical technology solutions.",

  email: "your.email@example.com",

  resume: "/documents/your-cv.pdf",

  socialLinks: {
    github: "https://github.com/your-username",
    linkedin: "https://linkedin.com/in/your-username",
  },
};

// Technical skills grouped by category

export const skills = [
  {
    category: "Programming Languages",
    technologies: [
      "JavaScript",
      "PHP",
      "Python",
      "VB.NET",
    ],
  },

  {
    category: "Web Development",
    technologies: [
      "HTML",
      "CSS",
      "React",
      "Tailwind CSS",
    ],
  },

  {
    category: "Databases",
    technologies: [
      "MySQL",
      "MS Access",
      "SQL",
    ],
  },

  {
    category: "Tools & Technologies",
    technologies: [
      "Git",
      "GitHub",
      "VS Code",
      "Linux",
    ],
  },
];

// Featured portfolio projects

export const projects = [
  {
    id: 1,
    title: "IoT Smart Solar Tracker",

    category: "IoT & Embedded Systems",

    description:
      "An IoT-based solar panel tracking and monitoring project focused on optimizing solar energy harvesting through automated panel positioning and performance monitoring.",

    technologies: [
      "IoT",
      "Sensors",
      "Embedded Systems",
      "Web Dashboard",
    ],

    github: "",
    demo: "",
  },

  {
    id: 2,
    title: "Chama Pamoja",

    category: "Web Development",

    description:
      "A web application project focused on helping chama groups manage group information, contributions and financial records.",

    technologies: [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],

    github: "",
    demo: "",
  },

  {
    id: 3,
    title: "Daily Expense Tracker",

    category: "Desktop Application",

    description:
      "A VB.NET desktop application for recording student expenses, managing financial records through MS Access and generating expense reports.",

    technologies: [
      "VB.NET",
      "MS Access",
      "SQL",
    ],

    github: "",
    demo: "",
  },

  {
    id: 4,
    title: "StudentsNest",

    category: "Web Application",

    description:
      "A student housing platform concept designed to help students discover available accommodation and connect directly with property owners.",

    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
    ],

    github: "",
    demo: "",
  },
];

// Education background

export const education = [
  {
    institution:
      "The Catholic University of Eastern Africa",

    qualification: "Computer Science",

    period: "Add your study dates",

    description:
      "Academic studies in computing, software development, information systems and related areas of computer science.",
  },
];

// Professional experience

export const experience = [
  {
    organization:
      "Eldoret National Polytechnic",

    role: "ICT Industrial Attachment",

    department: "ICT Department",

    period: "Add your attachment dates",

    description:
      "Practical exposure to hardware maintenance, systems administration, laboratory security, IT support and helpdesk operations.",
  },
];
