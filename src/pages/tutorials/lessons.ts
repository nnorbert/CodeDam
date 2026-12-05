export interface TutorialLesson {
  id: string;
  title: string;
  slug: string;
  description: string;
}

function slugFromTitle(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const tutorialLessons: TutorialLesson[] = [
  {
    id: "jx4S7CE3ndA",
    title: "The basics of CodeDam",
    description:
      "Open the playground, meet the blocks, and run your first program.",
  },
  {
    id: "Y36JKmc2vZg",
    title: "Statements and expressions",
    description:
      "See which blocks are steps in a program, and which ones produce a value.",
  },
  {
    id: "E2IYmVyPx5U",
    title: "Variables and constants",
    description: "Give a value a name, then use that name somewhere else in your project.",
  },
  {
    id: "vakbkBFcjHU",
    title: "Decisions",
    description: "Tell the program to choose a path when a condition is true.",
  },
  {
    id: "CExuCjg2qe0",
    title: "Loops",
    description: "Repeat a group of blocks instead of placing the same ones again and again.",
  },
  {
    id: "pvc5QE0As3w",
    title: "Save and Load",
    description: "Keep a project on your computer and open it again when you come back.",
  },
].map((lesson) => ({
  ...lesson,
  slug: slugFromTitle(lesson.title),
}));

export function tutorialPath(lesson: TutorialLesson) {
  return `/tutorials/${lesson.slug}`;
}

export function tutorialEmbedUrl(id: string) {
  return `https://www.youtube.com/embed/${id}`;
}

export function tutorialWatchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}
