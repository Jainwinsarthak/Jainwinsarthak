import { readFile } from "fs/promises";
import path from "path";

export async function loadRepositoryReadme(): Promise<string> {
  try {
    const readmePath = path.join(process.cwd(), "README.md");
    return await readFile(readmePath, "utf-8");
  } catch {
    return `# Sarthak Jain\n\nC++ | Python | Robotics | DSA\n\nUnable to locate README.md in workspace root.`;
  }
}

export async function loadSnakeWorkflow(): Promise<string> {
  try {
    const workflowPath = path.join(
      process.cwd(),
      ".github",
      "workflows",
      "snake.yml"
    );
    return await readFile(workflowPath, "utf-8");
  } catch {
    return "";
  }
}
