export type Mission = {
  id: string;
  title: string;
  category: string;
  problem: string;
  concept: string;
  status: string;
  started: string;
  technologies: string[];
  color: string;
  demo?: string;
  github?: string;
};

// Replace these clearly marked starter briefs with real team missions as they begin.
export const missions: Mission[] = [
  {
    id: "001",
    title: "The Everyday Brief",
    category: "Everyday life",
    problem: "A small everyday friction worth a closer look.",
    concept: "Gather observations, then shape a useful first prototype.",
    status: "OPEN BRIEF",
    started: "Add Sunday",
    technologies: ["To be decided"],
    color: "#8f302c",
  },
  {
    id: "002",
    title: "The Learning Loop",
    category: "Education",
    problem: "A learning experience the team would like to improve.",
    concept: "Explore a more practical, welcoming way to learn.",
    status: "OPEN BRIEF",
    started: "Add Sunday",
    technologies: ["To be decided"],
    color: "#4d687b",
  },
  {
    id: "003",
    title: "The Green Signal",
    category: "Environment",
    problem: "An environmental challenge to investigate together.",
    concept: "Start with local observations and test a focused idea.",
    status: "OPEN BRIEF",
    started: "Add Sunday",
    technologies: ["To be decided"],
    color: "#4d6b51",
  },
  {
    id: "004",
    title: "The Open Question",
    category: "AI",
    problem: "A question about where AI can be useful in daily life.",
    concept: "Research the need before choosing any technology.",
    status: "OPEN BRIEF",
    started: "Add Sunday",
    technologies: ["To be decided"],
    color: "#756082",
  },
];
