import { execFileSync } from "node:child_process";

export function getBuildCommit() {
  const { SOURCE_COMMIT, VERCEL_GIT_COMMIT_SHA, GITHUB_SHA, CI_COMMIT_SHA } = process.env;
  const deploymentSha = SOURCE_COMMIT || VERCEL_GIT_COMMIT_SHA || GITHUB_SHA || CI_COMMIT_SHA;

  try {
    const [sha, date] = execFileSync(
      "git",
      ["show", "--no-patch", "--format=%H%n%cI", "--end-of-options", deploymentSha || "HEAD"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    )
      .trim()
      .split(/\r?\n/);
    return { sha: deploymentSha || sha, date };
  } catch {
    return { sha: deploymentSha || "unknown", date: "" };
  }
}
