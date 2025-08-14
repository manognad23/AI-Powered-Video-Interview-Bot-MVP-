import { RoleDescription } from '../types';

export const mockRoles: RoleDescription[] = [
  {
    title: "Senior Frontend Developer",
    description: "We are looking for a Senior Frontend Developer to join our engineering team. You will be responsible for building modern, responsive web applications using React, TypeScript, and modern CSS frameworks. The ideal candidate has experience with component libraries, state management, and frontend testing.",
    requirements: [
      "5+ years of frontend development experience",
      "Expert level React and TypeScript skills",
      "Experience with modern build tools and testing frameworks",
      "Strong understanding of responsive design and accessibility",
      "Experience with API integration and state management"
    ],
    level: "senior"
  },
  {
    title: "Full Stack Developer",
    description: "Join our growing team as a Full Stack Developer working on both frontend and backend systems. You'll work with React, Node.js, and cloud technologies to build scalable web applications that serve thousands of users daily.",
    requirements: [
      "3+ years of full stack development experience",
      "Proficiency in React, Node.js, and databases",
      "Experience with cloud platforms (AWS/Azure/GCP)",
      "Understanding of RESTful APIs and microservices",
      "Experience with CI/CD pipelines"
    ],
    level: "mid"
  },
  {
    title: "Junior Software Engineer",
    description: "We're seeking a motivated Junior Software Engineer to join our development team. This is an excellent opportunity for someone starting their career in software development to work on real-world projects with mentorship from senior developers.",
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "Basic knowledge of JavaScript, HTML, and CSS",
      "Familiarity with version control (Git)",
      "Strong problem-solving skills",
      "Eagerness to learn and grow"
    ],
    level: "junior"
  },
  {
    title: "Technical Lead",
    description: "We're looking for an experienced Technical Lead to guide our engineering team and drive technical decisions. You'll be responsible for architecture design, code reviews, mentoring developers, and ensuring technical excellence across projects.",
    requirements: [
      "7+ years of software development experience",
      "2+ years of technical leadership experience",
      "Strong architecture and system design skills",
      "Experience mentoring and leading development teams",
      "Excellent communication and project management skills"
    ],
    level: "lead"
  }
];