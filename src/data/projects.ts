export interface ProjectGalleryItem {
  src: string;
  alt: string;
  label: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectEntry {
  id: string;
  title: string;
  period: string;
  context: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: {
    src: string;
    alt: string;
  };
  gallery?: ProjectGalleryItem[];
}

export const projects: ProjectEntry[] = [
  {
    id: "supermarket",
    title: "Retail Ordering & Inventory Management",
    period: "Oct – Dec 2026",
    context: "Full-Stack Web App · Azure App Service",
    summary:
      "Full-stack retail storefront and inventory dashboard built with C#, ASP.NET Core, Entity Framework Core, SQL Server, React, and TypeScript. Includes a budget-aware Azure AI shopping assistant, 71 automated tests, and GitHub Actions CI/CD.",
    stack: ["C#", "ASP.NET Core", "SQL Server", "React", "TypeScript", "Azure AI"],
    liveUrl:
      "https://supermarket-api-ll-ghgbdth2hsaqc3bh.denmarkeast-01.azurewebsites.net/",
    repoUrl: "https://github.com/loriling77/supermarket-management-system",
    image: {
      src: "/images/projects/supermarket-dashboard.png",
      alt: "Supermarket management dashboard showing sales overview and inventory alerts",
    },
  },
  {
    id: "returns",
    title: "Customer Returns Portal",
    period: "Nov 2026",
    context: "BathroomSpareParts Technical Demo",
    summary:
      "Python, Flask, and SQLite portal for customer return submissions, staff review queues, warehouse findings, and credit note reconciliation. Built using AI coding agents across parallel Git worktrees and verified with 87 pytest tests.",
    stack: ["Python", "Flask", "SQLite", "pytest", "AI Coding Agents"],
    liveUrl: "https://returns.wanony.dev/",
    repoUrl: "https://github.com/loriling77/returns-system",
    image: {
      src: "/images/projects/returns-queue.png",
      alt: "BathroomSpareParts staff review queue in the Python/Flask returns portal",
    },
  },
  {
    id: "wikipedia",
    title: "Wikipedia Training Browser Extension",
    period: "May – Aug 2026",
    context: "University of St Andrews MSc Dissertation",
    summary:
      "Built a Chromium extension with React, JavaScript, Python, and Flask that preserved learner training progress across Wikipedia pages and provided trainers with a dashboard to monitor tasks, answer questions, and respond to help requests. Shaped through requirements gathering and a recorded demonstration with Wikimedia UK staff, trainers, and St Andrews students and staff.",
    stack: ["React", "JavaScript", "Python", "Flask", "Chromium Extension APIs"],
    gallery: [
      {
        src: "/images/projects/wiki-01-signin.png",
        alt: "Extension sign-in popup asking trainees or trainers to enter their ID",
        label: "Sign-in",
        caption: "ID-based sign-in opening either the trainee panel or trainer dashboard.",
        width: 281,
        height: 187,
      },
      {
        src: "/images/projects/wiki-02-trainee-tasks.png",
        alt: "Trainee My Tasks extension panel showing 0 of 2 tasks completed and help request buttons",
        label: "Task list",
        caption: "Persistent trainee checklist with Wikipedia shortcut, help request, and review actions.",
        width: 162,
        height: 202,
      },
      {
        src: "/images/projects/wiki-03-tour-profile.png",
        alt: "Contextual Wikipedia tour tooltip highlighting the top-right profile menu",
        label: "Tour · Profile",
        caption: "In-page guided tour anchoring contextual tips directly onto Wikipedia's header.",
        width: 157,
        height: 124,
      },
      {
        src: "/images/projects/wiki-04-tour-article.png",
        alt: "Wikipedia main page spotlighting Today's featured article with step-by-step tour controls",
        label: "Tour · Article",
        caption: "Focused spotlight explaining Wikipedia sections without leaving the live page.",
        width: 147,
        height: 115,
      },
      {
        src: "/images/projects/wiki-05-sandbox-guide.png",
        alt: "Interactive step guide instructing the learner to open their account menu and Sandbox",
        label: "Sandbox guide",
        caption: "Action-driven step prompt guiding learners into their Wikipedia Sandbox.",
        width: 311,
        height: 122,
      },
      {
        src: "/images/projects/wiki-06-tasks-complete.png",
        alt: "Trainee panel showing 2 of 2 tasks completed at 100 percent progress",
        label: "Progress synced",
        caption: "Cross-page state keeps task completion updated across Wikipedia navigations.",
        width: 157,
        height: 213,
      },
      {
        src: "/images/projects/wiki-07-all-done.png",
        alt: "Completion popup prompting trainee to open the post-training feedback survey",
        label: "Completion",
        caption: "Completion dialog linking finished learners to the training feedback survey.",
        width: 158,
        height: 226,
      },
      {
        src: "/images/projects/wiki-08-admin-assign.png",
        alt: "Admin panel allowing trainers to assign Wikipedia editing tasks to trainees",
        label: "Assign tasks",
        caption: "Trainer setup screen for assigning editing tasks to workshop trainees.",
        width: 169,
        height: 168,
      },
      {
        src: "/images/projects/wiki-09-trainer-dashboard.png",
        alt: "Live trainer progress dashboard showing trainee task progress, help alerts, and recent activity",
        label: "Trainer dashboard",
        caption: "Real-time Flask-backed trainer view displaying task progress, Wikipedia status, and help alerts.",
        width: 390,
        height: 194,
      },
    ],
  },
];
