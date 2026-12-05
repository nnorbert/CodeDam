import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { userInputModal } from "../../../../components/UserInputModal/UserInputModal";
import { userOutputModal } from "../../../../components/UserOutputModal/UserOutputModal";
import { tutorialExamples } from "../../../../pages/tutorials/examples";
import { CANVAS_ID } from "../../../../utils/constants";
import { Executor } from "../../Executor";
import { loadProject } from "../deserialize";
import { validateProjectFile } from "../validate";

const examplesDir = join(process.cwd(), "public/examples");

const expectedOutput: Record<string, unknown[]> = {
  "say-hello.codedam.json": ["Hello!"],
  "add-two-numbers.codedam.json": [7],
  "days-in-a-week.codedam.json": ["A week has 7 days", 63],
  "can-you-ride.codedam.json": ["You can ride!"],
  "count-to-five.codedam.json": [1, 2, 3, 4, 5],
  "make-a-sentence.codedam.json": ["I can code", 10],
  "ask-your-name.codedam.json": ["Hello Sam"],
};

async function runProject(fileName: string, answer?: string): Promise<unknown[]> {
  const raw = JSON.parse(readFileSync(join(examplesDir, fileName), "utf-8"));
  const validation = validateProjectFile(raw);
  expect(validation.ok, fileName).toBe(true);
  if (!validation.ok) {
    return [];
  }

  const executor = new Executor(CANVAS_ID);
  const warnings = loadProject(executor, validation.file);
  expect(warnings, fileName).toEqual([]);

  const outputs: unknown[] = [];
  const unsubscribeOutput = userOutputModal.subscribe((request) => {
    if (!request) return;
    outputs.push(request.value);
    request.resolve();
  });
  const unsubscribeInput = userInputModal.subscribe((request) => {
    if (!request) return;
    request.resolve(answer ?? (request.valueType === "number" ? "9" : "Sam"));
  });

  try {
    const generator = executor.execute();
    let step = await generator.next();
    let steps = 0;
    while (!step.done) {
      steps += 1;
      if (steps > 200) {
        throw new Error(`${fileName} did not finish within 200 steps`);
      }
      step = await generator.next();
    }
  } finally {
    unsubscribeOutput();
    unsubscribeInput();
  }

  return outputs;
}

describe("downloadable tutorial examples", () => {
  it("lists every project file in public/examples", () => {
    const onDisk = readdirSync(examplesDir).filter((name) => name.endsWith(".codedam.json")).sort();
    const listed = tutorialExamples.map((example) => example.file).sort();
    expect(listed).toEqual(onDisk);
  });

  it("Can you ride? compares the entered age with the limit constant", async () => {
    await expect(runProject("can-you-ride.codedam.json", "9")).resolves.toEqual(["You can ride!"]);
    await expect(runProject("can-you-ride.codedam.json", "7")).resolves.toEqual(["Not yet"]);
  });

  it.each(tutorialExamples)("$title loads and produces the expected output", async (example) => {
    const raw = JSON.parse(readFileSync(join(examplesDir, example.file), "utf-8"));
    expect(raw.metadata?.name).toBe(example.title);
    await expect(runProject(example.file)).resolves.toEqual(expectedOutput[example.file]);
  });
});
