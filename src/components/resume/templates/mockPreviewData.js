// src/components/resume/templates/mockPreviewData.js

export const mockPreviewData = {
  personalInfo: {
    fullName: "Jonathan Doe",
    jobTitle: "Senior Software Engineer",
    email: "jonathan.doe@email.com",
    phoneNumber: "+1 (555) 019-2834",
    location: "San Francisco, CA",
    website: "johndoe.dev",
    summary: "Result-driven Software Engineer with over 6 years of experience designing, building, and maintaining scalable web applications. Expert in React, Node.js, and cloud architecture with a proven track record of improving application performance by 40%."
  },
  experience: [
    {
      id: "exp-1",
      company: "TechCorp Solutions",
      position: "Lead Frontend Engineer",
      location: "San Francisco, CA",
      employmentType: "full-time",
      startDate: "2023-01",
      endDate: "present",
      current: true,
      description: "• Led a team of 5 engineers to migrate a legacy codebase to modern React, boosting load speeds by 35%.\n• Architected a reusable design system utilized across 3 core corporate products.\n• Mentored junior developers and established strict code quality guidelines."
    },
    {
      id: "exp-2",
      company: "Innovate Web Studio",
      position: "Software Engineer",
      location: "Austin, TX",
      employmentType: "full-time",
      startDate: "2020-06",
      endDate: "2022-12",
      current: false,
      description: "• Built and optimized RESTful APIs handling over 10k daily active requests.\n• Collaborated closely with UI/UX designers to implement pixel-perfect user dashboards."
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "State University",
      degree: "Bachelor of Science",
      fieldOfStudy: "Computer Science",
      startDate: "2016-09",
      endDate: "2020-05",
      grade: "3.8 GPA"
    }
  ],
  skills: [
    { name: "React / Next.js" },
    { name: "TypeScript" },
    { name: "Node.js" },
    { name: "Tailwind CSS" },
    { name: "AWS (S3/Lambda)" },
    { name: "GraphQL" }
  ],
  projects: [
    {
      id: "proj-1",
      name: "E-Commerce Orchestrator",
      technologies: "Next.js, Stripe, PostgreSQL",
      description: "A high-performance headless commerce platform reducing checkout drop-offs by 18%."
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      issueDate: "2025"
    }
  ]
};