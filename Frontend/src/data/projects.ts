export interface Project {
  slug: string;
  title: string;
  description: string;
  content: string;
  tech: string[];
  features: string[];
  image: string;
  github: string;
  demo: string;
  outcome: string;
  category: "Web" | "AI" | "Mobile" | "Design";
  status: "CODING" | "CONCEPT" | "LIVE" | "BETA" | "PRODUCTION";
}

export const projects: Project[] = [
  {
    slug: "task-management-system",
    title: "Task Management System",
    description:
      "A full-stack task management web application with secure authentication and role-based access control.",
    content:
      "Developed a full-stack task management application using MongoDB, Express.js, React.js, and Node.js to manage projects and tasks efficiently. Implemented JWT-based authentication and role-based access control for secure user management. Designed RESTful APIs for project creation, task assignment, status tracking, and deadline management.",
    features: [
      "JWT-based authentication for secure user sessions",
      "Role-based access control for admins and team members",
      "RESTful APIs for project and task workflows",
      "Responsive dashboard for tracking tasks and deadlines",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/projects/project1.png",
    github: "https://github.com/DeepakMohan15",
    demo: "#",
    outcome:
      "Delivered a polished task management platform with secure access control and task tracking capabilities.",
    category: "Web",
    status: "LIVE",
  },
  {
    slug: "library-management-system",
    title: "Library Management System",
    description:
      "A full-stack library management app for tracking books, members, and issue/return transactions.",
    content:
      "Developed a full-stack web application to manage books, members, and issue/return transactions. Implemented RESTful APIs and CRUD operations for book inventory and user management. Designed a responsive admin dashboard to monitor book availability and due dates.",
    features: [
      "Full CRUD operations for books and members",
      "Issue/return transaction management",
      "Responsive admin dashboard for inventory monitoring",
      "Secure user management and role-based workflows",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/projects/project2.png",
    github: "https://github.com/DeepakMohan15",
    demo: "#",
    outcome:
      "Built a complete library management solution for efficient inventory and transaction tracking.",
    category: "Web",
    status: "LIVE",
  },
  {
    slug: "meeting-scheduler-web-application",
    title: "Meeting Scheduler Web Application",
    description:
      "A MERN-stack meeting scheduling app with JWT authentication and email-based booking invitations.",
    content:
      "Developed a full-stack meeting scheduling application using MongoDB, Express.js, React.js, and Node.js with secure JWT authentication. Designed and implemented RESTful APIs for meeting creation, booking management, and user role-based access control. Integrated SMTP-based email invitations for meeting coordination.",
    features: [
      "Secure JWT authentication and access control",
      "Meeting creation and booking management",
      "SMTP email invitation system for attendees",
      "MERN-stack architecture with responsive UI",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/projects/project3.png",
    github: "https://github.com/DeepakMohan15",
    demo: "#",
    outcome:
      "Developed a meeting scheduler with secure booking and email invitation workflows.",
    category: "Web",
    status: "LIVE",
  },
];
