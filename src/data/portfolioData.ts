export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  category: string;
  metrics?: string;
  badge?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  duration: string;
  location: string;
  isPlaceholder?: boolean;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
  practices: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
  location?: string;
  highlights?: string[];
  isPlaceholder?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
  isPlaceholder?: boolean;
}

export const portfolioData = {
  personal: {
    name: "Yusuf Ali",
    role: "Java Developer",
    headline: "Java Developer building scalable and reliable software.",
    bio: "I'm a Java developer specializing in Spring Boot, REST APIs, MySQL, and backend application development. I enjoy building clean, maintainable and scalable software solutions.",
    location: "Available for Remote & Relocation",
    availability: "Open for Opportunities",
    email: "yusufali.dev@example.com", // [EDIT HERE] replace with your actual email
    github: "https://github.com/yusufali2607", // [EDIT HERE] replace with your GitHub profile
    linkedin: "https://linkedin.com/in/yusufali", // [EDIT HERE] replace with your LinkedIn profile
    resumeUrl: "#contact", // [EDIT HERE] link to your PDF resume or contact section
  },

  stats: [
    {
      label: "Experience",
      value: "2+ Years",
      detail: "Backend & Systems",
      icon: "Briefcase"
    },
    {
      label: "Projects",
      value: "Multiple",
      detail: "Production & Academic",
      icon: "Code2"
    },
    {
      label: "Focus Area",
      value: "Backend Focused",
      detail: "Spring Boot & APIs",
      icon: "Layers"
    },
    {
      label: "Mindset",
      value: "Always Learning",
      detail: "Clean Architecture",
      icon: "Sparkles"
    }
  ],

  about: {
    heading: "About Me",
    subheading: "Passionate about robust architectures, deterministic APIs, and high-performance backend systems.",
    paragraphs: [
      "I am a Java Developer focused on backend engineering and constructing reliable, scalable web applications. My core strength lies in translating complex business requirements into clean, modular Java code and RESTful microservices.",
      "With hands-on experience spanning Spring Boot, Hibernate ORM, and MySQL database modeling, I ensure backend solutions are performant, transactional, and maintainable. I also incorporate modern DevOps tools like Docker, Jenkins CI/CD, and AWS cloud services into my daily workflow to streamline deployment and automated quality gates.",
      "Whether designing data access layers with JDBC/Hibernate or integrating real-time communication protocols, I prioritize code clarity, unit testing, and architectural integrity."
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Hibernate",
      "MySQL",
      "Docker",
      "Jenkins",
      "AWS",
      "Git"
    ]
  },

  skills: [
    {
      title: "Backend Development",
      description: "Robust server-side architecture, APIs, and ORM mapping.",
      iconName: "Server",
      skills: ["Java", "Spring Boot", "Spring MVC", "Hibernate", "JDBC", "RESTful APIs"]
    },
    {
      title: "Database Management",
      description: "Relational data modeling, querying, and schema tuning.",
      iconName: "Database",
      skills: ["MySQL", "MySQL Workbench"]
    },
    {
      title: "DevOps & Cloud",
      description: "Continuous integration, containerization, and cloud deployment.",
      iconName: "Cloud",
      skills: ["AWS", "Docker", "Jenkins", "Linux", "CI/CD"]
    },
    {
      title: "Frontend Integration",
      description: "Client-side rendering, templating, and responsive UI components.",
      iconName: "Layout",
      skills: ["HTML", "CSS", "JavaScript", "Angular", "Thymeleaf", "Bootstrap"]
    },
    {
      title: "Development & Testing Tools",
      description: "Productivity tools, build systems, and test frameworks.",
      iconName: "Wrench",
      skills: ["Git", "Maven", "Postman", "Eclipse", "Spring Tool Suite", "VS Code", "JUnit"]
    }
  ] as SkillCategory[],

  experience: [
    {
      id: "exp-1",
      title: "Java Developer / Software Engineer",
      company: "[Company Name Placeholder]",
      duration: "[Duration: e.g. 2023 - Present]",
      location: "[Location / Remote]",
      isPlaceholder: true,
      responsibilities: [
        "Architect and implement RESTful web services and backend APIs using Spring Boot and Java.",
        "Design relational database schemas and optimize query performance with MySQL and Hibernate ORM.",
        "Implement unit and integration tests using JUnit and Mockito to ensure high code quality and test coverage.",
        "Collaborate in cross-functional Agile sprints, participating in daily standups and code reviews."
      ],
      technologies: ["Java", "Spring Boot", "REST APIs", "MySQL", "Hibernate", "Git", "Maven", "Docker"],
      contributions: [
        "Engineered reliable API endpoints with standardized error handling and request validation.",
        "Participated in database optimization reducing query execution latency across core entities.",
        "Automated build and test workflows using Maven and Jenkins CI pipelines."
      ],
      practices: ["Agile/Scrum", "TDD Principles", "Clean Code Architecture", "REST API Versioning"]
    },
    {
      id: "exp-2",
      title: "Associate Software Developer",
      company: "[Previous Organization / Internship Placeholder]",
      duration: "[Duration: e.g. 2022 - 2023]",
      location: "[Location / Remote]",
      isPlaceholder: true,
      responsibilities: [
        "Assisted in developing enterprise web applications utilizing Spring MVC and JDBC database connections.",
        "Built responsive UI modules integrated with backend services using Bootstrap, HTML5, and JavaScript.",
        "Participated in debugging, bug tracking, and code refactoring based on senior engineer code reviews."
      ],
      technologies: ["Java", "Spring MVC", "JDBC", "MySQL", "Postman", "Git", "HTML/CSS", "Bootstrap"],
      contributions: [
        "Implemented secure user authentication and authorization mechanisms.",
        "Authored comprehensive API documentation using Postman collections.",
        "Refactored legacy modules to adhere to modern object-oriented programming standards."
      ],
      practices: ["Git Flow", "Code Documentation", "Peer Code Reviews", "API Testing"]
    }
  ] as ExperienceItem[],

  projects: [
    {
      id: "chatroom-web-app",
      title: "Chatroom Web Application",
      badge: "Real-Time Communication",
      category: "Full Stack / Real-Time",
      description: "A real-time chatroom web application built using Spring Boot and WebSocket technology, enabling users to communicate through seamless, low-latency messaging.",
      technologies: [
        "Java",
        "Spring Boot",
        "WebSocket",
        "Thymeleaf",
        "Bootstrap",
        "Jenkins",
        "Docker",
        "SonarQube",
        "Artifactory"
      ],
      features: [
        "Real-time communication via STOMP protocol over WebSockets",
        "WebSocket integration with topic broadcast & user session handling",
        "Responsive, mobile-ready UI built with Thymeleaf & Bootstrap",
        "Robust Spring Boot backend with event-driven architecture",
        "Automated CI/CD pipeline orchestrated through Jenkins",
        "Docker containerization for consistent multi-environment deployment",
        "Code quality and static analysis automated via SonarQube"
      ],
      githubUrl: "https://github.com/yusufali2607/chatroom-web-application",
      liveUrl: "https://example.com/demo/chatroom",
    },
    {
      id: "employee-payroll-system",
      badge: "Enterprise Management",
      category: "Enterprise Full Stack",
      description: "An employee payroll management application designed to manage employee records, calculate compensation structures, and streamline payroll-related operations through a structured full-stack architecture.",
      technologies: [
        "Java",
        "Spring Boot",
        "Hibernate",
        "Angular",
        "MySQL"
      ],
      features: [
        "Comprehensive employee profile and department management",
        "Automated salary, tax deduction, and payroll disbursement calculations",
        "Secure REST APIs with standard HTTP status conventions and validations",
        "Relational MySQL database integration with optimized transactions",
        "Interactive, single-page frontend built with Angular components",
        "Hibernate ORM for object-relational mapping and entity lifecycle management"
      ],
      githubUrl: "https://github.com/yusufali2607/employee-payroll-system",
      liveUrl: "https://example.com/demo/payroll",
    }
  ] as Project[],

  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Technology / Science in Computer Science / Engineering",
      institution: "[Your University / College Name Placeholder]",
      graduationYear: "[Graduation Year: e.g. 2024]",
      location: "[City, Country]",
      isPlaceholder: true,
      highlights: [
        "Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming (Java), Database Management Systems, Software Engineering, Computer Networks.",
        "Graduated with distinction / strong focus on backend software development principles."
      ]
    }
  ] as EducationItem[],

  certifications: [
    {
      id: "cert-placeholder-1",
      title: "[Certification Title: e.g. Oracle Certified Professional: Java SE Developer]",
      issuer: "[Issuing Authority: e.g. Oracle / Coursera / Udemy / AWS]",
      issueDate: "[Issue Date: e.g. 2024]",
      credentialId: "[Credential ID: e.g. UC-XXXXX]",
      isPlaceholder: true,
      skills: ["Java SE", "Object-Oriented Design", "Concurrency", "Collections Framework"]
    }
  ] as CertificationItem[],

  codeSnippet: `// YusufAli.java
package dev.yusufali;

import org.springframework.stereotype.Component;
import java.util.List;

@Component
public class Developer {
    private final String name = "Yusuf Ali";
    private final String role = "Java Developer";
    private final String[] skills = {
        "Java",
        "Spring Boot",
        "REST APIs",
        "MySQL"
    };

    public String buildScalableSoftware() {
        return "Building clean, maintainable & reliable solutions.";
    }

    public List<String> getCoreStrengths() {
        return List.of(
            "Clean Architecture",
            "High Throughput APIs",
            "Database Optimization",
            "CI/CD Integration"
        );
    }
}`
};
