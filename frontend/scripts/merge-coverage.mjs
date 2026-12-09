import { existsSync, readdirSync, readFileSync } from "node:fs";

import coverageLib from "istanbul-lib-coverage";
import reportLib from "istanbul-lib-report";
import reports from "istanbul-reports";

const { createCoverageMap } = coverageLib;
const { createContext } = reportLib;

function findCoverageFiles(directory) {
  if (!existsSync(directory)) return [];

  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = `${directory}/${entry.name}`;

    if (entry.isDirectory()) {
      return findCoverageFiles(path);
    }

    return entry.name === "coverage.json" ? [path] : [];
  });
}

const files = findCoverageFiles("test-results");

if (files.length === 0) {
  throw new Error("No coverage data found. Check your Playwright fixture.");
}

const coverageMap = createCoverageMap({});

for (const file of files) {
  const coverage = JSON.parse(readFileSync(file, "utf-8"));
  coverageMap.merge(coverage);
}

const context = createContext({
  dir: "coverage/report",
  coverageMap,
});

reports.create("html").execute(context);
reports.create("text-summary").execute(context);

console.log("Coverage report generated in coverage/report");
