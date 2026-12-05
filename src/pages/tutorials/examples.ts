export interface TutorialExample {
  title: string;
  description: string;
  file: string;
}

export const tutorialExamples: TutorialExample[] = [
  {
    title: "Say hello",
    description: "Save a greeting in a variable, then show it.",
    file: "say-hello.codedam.json",
  },
  {
    title: "Add two numbers",
    description: "Add 3 apples and 4 oranges, and show the total.",
    file: "add-two-numbers.codedam.json",
  },
  {
    title: "Days in a week",
    description: "A week always has 7 days. Ask how many weeks, then show the total.",
    file: "days-in-a-week.codedam.json",
  },
  {
    title: "Can you ride?",
    description: "Ask for an age and compare it with a limit of 8.",
    file: "can-you-ride.codedam.json",
  },
  {
    title: "Count to five",
    description: "Repeat a step, adding one each time, until the count reaches five.",
    file: "count-to-five.codedam.json",
  },
  {
    title: "Make a sentence",
    description: "Join words into a sentence, then count its letters.",
    file: "make-a-sentence.codedam.json",
  },
  {
    title: "Ask your name",
    description: "Ask for a name, then say hello to that person.",
    file: "ask-your-name.codedam.json",
  },
];

export function tutorialExampleHref(example: TutorialExample) {
  return `/examples/${example.file}`;
}
