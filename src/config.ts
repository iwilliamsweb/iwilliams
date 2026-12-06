export const siteConfig = {
  name: "Iyonna Williams",
  title: "",
  description: "Portfolio website of Iyonna Williams",
  accentColor: "#1d4ed8",
  social: {
    email: "your-email@example.com",
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/iwilliams",
  },
  aboutMe:
    "I am an Agile Engineer experienced in delivering iterative, high-quality solutions within cross-functional teams. I collaborate closely with product owners and stakeholders to translate requirements into secure, scalable, and maintainable implementations. I emphasize automation, CI/CD, and continuous improvement, with a security-first mindset that prioritizes least-privilege access, risk awareness, and system reliability. I am comfortable working in Scrum and Kanban environments, contributing to efficient delivery while maintaining strong technical and security standards. I take a pragmatic, disciplined approach to problem-solving, balancing speed, quality, and long-term sustainability.",
  skills: ["Security", "Python", "Agile", "CI/CD", "Research", "Artificial Intelligence"],
  projects: [
    {
      name: "Research",
      description:
        "Peer-reviewed papers from my research at Penn State:",
      link: "",
      publications: [
        {
          title: "Threat model for securing internet of things (IoT) network at device-level",
          venue: "Internet of Things",
          year: "2020",
          link: "https://pure.psu.edu/en/publications/threat-model-for-securing-internet-of-things-iot-network-at-devic/",
        },
        {
          title: "Protecting financial transactions through networks and point of sales",
          venue: "",
          year: "2020",
          link: "https://pure.psu.edu/en/publications/protecting-financial-transactions-through-networks-and-point-of-s/",
        },
        {
          title: "TUI model for data privacy assessment in IoT networks",
          venue: "Internet of Things",
          year: "2022",
          link: "https://pure.psu.edu/en/publications/tui-model-for-data-privacy-assessment-in-iot-networks/",
        },
      ],
      skills: ["IoT", "Threat Modeling", "Data Privacy"],
    },
    {
      name: "AI Telegram Bot to Gather Government Contract Information",
      description:
        "Utilizing APIs to scrape data and filter data based on weighted preferences",
      link: "",
      skills: ["Python", "Integration", "Artificial Intelligence"],
    },
  ],
  experience: [
    {
      company: "De Lage Landen Financial Services",
      title: "Agile Engineer - Salesforce Developer",
      dateRange: "June 2022 - Present",
      bullets: [
        "Built scalable Salesforce solutions using Flow across Service Cloud and Sales Cloud and collaborated with product team to define technical requirements",
        "Enforced security best practices through permissions, sharing, and access controls",
        "Supported CI/CD deployments using source control and automated release processes"
      ],
    },
    {
      company: "Pennsylvania State University",
      title: "Research Assistant",
      dateRange: "Aug 2019 - May 2023",
      bullets: [
        "Conducted research on Internet of Things, cloud computing, risk management, and blockchain technology",
        "Threat Model for Securing Internet of Things (IoT) Network at Device-Level",
        "Protecting Financial Transactions through Networks and Point of Sales",
        "TUI Model for Data Privacy Assessment in IoT Networks",
        "ICSSA 2020 Best Student Paper Award"
      ],
    },
    {
      company: "Federal Reserve Board of Governors",
      title: "Technology Services Intern",
      dateRange: "Jun 2020 - Aug 2020",
      bullets: [
        "Programmed automated testing scripts for the law Enforcement Unit to improve efficiency of the adjudication process",
        "Utilized agile methodology and took lead on business projects to completion for management",
        "Collaborated with key stakeholders to implement and assess new technology for the organization",
      ],
    },
  ],
  education: [
    {
      school: "Pennsylvania State University",
      degree: "Masters of Science - Informatics",
      dateRange: "2022 - 2023",
      achievements: [
        "Concentration: Cybersecurity"
      ],
    },
    {
      school: "Pennsylvania State University",
      degree: "Bachelor of Science - Information Sciences and Technology",
      dateRange: "2018 - 2022",
      achievements: [
        "Minor in Security Risk Analysis",
        "Student Director (2020-2021) of the IST Diplomats",
        "Gamma Tau Phi Honor Society",
      ],
    },
  ],
  certifications: [
    {
      name: "Certified in Cybersecurity (CC)",
      issuer: "ISC2",
      date: "",
      link: "",
    },
    {
      name: "Agentforce Specialist",
      issuer: "Salesforce",
      date: "",
      link: "",
    },
  ],
};
