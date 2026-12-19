const tasks = [
  {
    id: 1,
    title: "Implement User Authentication",
    description:
      "Develop login, registration, and logout functionality using JWT authentication.",
    status: "IN_PROGRESS",
    priority: "HIGH",
    projectId: 1,
    assignedTo: 1,
    createdAt: "2026-12-01T09:30:00Z",
  },
  {
    id: 2,
    title: "Design Database Schema",
    description:
      "Create the database schema for users, projects, tasks, and comments.",
    status: "COMPLETED",
    priority: "HIGH",
    projectId: 1,
    assignedTo: 2,
    createdAt: "2026-12-02T10:00:00Z",
  },
  {
    id: 3,
    title: "Build Dashboard UI",
    description:
      "Develop a responsive dashboard displaying project statistics and task summaries.",
    status: "TODO",
    priority: "MEDIUM",
    projectId: 2,
    assignedTo: 3,
    createdAt: "2026-12-03T11:15:00Z",
  },
  {
    id: 4,
    title: "Integrate Payment Gateway",
    description: "Integrate Razorpay APIs to support secure online payments.",
    status: "IN_PROGRESS",
    priority: "URGENT",
    projectId: 3,
    assignedTo: 4,
    createdAt: "2026-12-04T08:45:00Z",
  },
  {
    id: 5,
    title: "Write API Documentation",
    description:
      "Document all REST API endpoints, request parameters, and response structures.",
    status: "TODO",
    priority: "LOW",
    projectId: 1,
    assignedTo: 5,
    createdAt: "2026-12-05T12:30:00Z",
  },
  {
    id: 6,
    title: "Fix Checkout Validation Bug",
    description:
      "Resolve validation issues occurring when users submit incomplete checkout forms.",
    status: "IN_REVIEW",
    priority: "HIGH",
    projectId: 3,
    assignedTo: 1,
    createdAt: "2026-12-06T14:00:00Z",
  },
  {
    id: 7,
    title: "Implement Email Notifications",
    description:
      "Set up automated email notifications for task assignments and status updates.",
    status: "TODO",
    priority: "MEDIUM",
    projectId: 4,
    assignedTo: 2,
    createdAt: "2026-12-07T09:00:00Z",
  },
  {
    id: 8,
    title: "Optimize Database Queries",
    description:
      "Analyze slow database queries and improve performance using indexing and query optimization.",
    status: "IN_PROGRESS",
    priority: "HIGH",
    projectId: 5,
    assignedTo: 3,
    createdAt: "2026-12-08T10:45:00Z",
  },
  {
    id: 9,
    title: "Perform API Integration Testing",
    description:
      "Write integration tests to verify API functionality and handle edge cases.",
    status: "COMPLETED",
    priority: "MEDIUM",
    projectId: 2,
    assignedTo: 4,
    createdAt: "2026-12-09T13:20:00Z",
  },
  {
    id: 10,
    title: "Deploy Application to Production",
    description:
      "Configure production environment, deploy the application, and verify deployment health.",
    status: "TODO",
    priority: "URGENT",
    projectId: 5,
    assignedTo: 5,
    createdAt: "2026-12-10T15:30:00Z",
  },
];

const projects = [
  {
    id: 1,
    name: "Task Management Platform",
    description:
      "A platform for managing tasks, teams, assignments, and project workflows.",
    status: "IN_PROGRESS",
  },
  {
    id: 2,
    name: "Analytics Dashboard",
    description:
      "A centralized dashboard for monitoring business metrics and project performance.",
    status: "IN_PROGRESS",
  },
  {
    id: 3,
    name: "E-commerce Application",
    description:
      "An online shopping platform with product management, checkout, and payment processing.",
    status: "IN_PROGRESS",
  },
  {
    id: 4,
    name: "Notification Service",
    description:
      "A notification system supporting automated emails and real-time user updates.",
    status: "PLANNED",
  },
  {
    id: 5,
    name: "Backend Infrastructure",
    description:
      "Backend performance optimization, API testing, and production deployment.",
    status: "COMPLETED",
  },
];

const users = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    role: "ADMIN",
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "priya.patel@example.com",
    role: "PROJECT_MANAGER",
  },
  {
    id: 3,
    name: "Amit Verma",
    email: "amit.verma@example.com",
    role: "DEVELOPER",
  },
  {
    id: 4,
    name: "Sneha Gupta",
    email: "sneha.gupta@example.com",
    role: "DEVELOPER",
  },
  {
    id: 5,
    name: "Arjun Mehta",
    email: "arjun.mehta@example.com",
    role: "QA_ENGINEER",
  },
];

export { tasks, projects, users };
