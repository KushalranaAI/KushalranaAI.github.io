/**
 * Recent posts, copied by hand from the Medium feed (https://kushalrana448.medium.com/feed).
 * Newest first. Keep titles exactly as published; add a new post at the top and drop the oldest.
 */
/**
 * Featured videos, picked by hand from the channel feed. Titles exactly as published. To add one: put its id here
 * and save its thumbnail (https://i.ytimg.com/vi/<id>/maxresdefault.jpg, resized to 640x360) as
 * public/assets/img/videos/<id>.webp. Three fit one row.
 */
export const youtubeUrl = "https://www.youtube.com/@naaku-o2x";

export const videos: { id: string; title: string; date: string; topic: string }[] = [
  { id: "ma3lw89GbPw", title: "How to Become an AI Engineer in 2026 (7 Steps)", date: "Oct 2026", topic: "AI engineering" },
  { id: "5DyGcqcN0Sc", title: "Before You Start System Design: Learn These 35 Term", date: "Oct 2026", topic: "System design" },
  { id: "NoQJ7pra8QY", title: "Will AI Replace Software Engineers? My Honest Take", date: "Oct 2026", topic: "Career" },
];

export const mediumUrl = "https://kushalrana448.medium.com/";

export const posts: { title: string; href: string; date: string; topic: string }[] = [
  {
    title: "Backend Engineering: What is a Backend? And Why You Should Learn It from First Principles",
    href: "https://kushalrana448.medium.com/backend-engineering-what-is-a-backend-and-why-you-should-learn-it-from-first-principles-95c77da5e50f",
    date: "Mar 2026",
    topic: "Backend",
  },
  {
    title: "Backend Engineering: Core Principles You must know to survive in the AI era.",
    href: "https://kushalrana448.medium.com/backend-engineering-core-principles-you-must-know-d8dfd6bd947d",
    date: "Jan 2026",
    topic: "Backend",
  },
  {
    title: "System Design: Why We Need It and What It Actually Is",
    href: "https://kushalrana448.medium.com/system-design-why-we-need-it-and-what-it-actually-is-bd4884b05539",
    date: "May 2025",
    topic: "System design",
  },
  {
    title: "Unlocking the Secrets of Machine Learning: Bias, Cost, and… What Comes Next?",
    href: "https://kushalrana448.medium.com/unlocking-the-secrets-of-machine-learning-bias-cost-and-what-comes-next-e2f2245aea18",
    date: "Jan 2025",
    topic: "Machine learning",
  },
  {
    title: "Mathematical Foundations of ML: Probability, Statistics, Linear Algebra, and Optimization",
    href: "https://kushalrana448.medium.com/mathematical-foundations-of-ml-probability-statistics-linear-algebra-and-optimization-14e9a52c18b0",
    date: "Jan 2025",
    topic: "Machine learning",
  },
];
