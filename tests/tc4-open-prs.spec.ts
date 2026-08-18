import { expect, test, type APIRequestContext } from "@playwright/test";
import { stringify } from "csv-stringify/sync";
import { mkdir, writeFile } from "node:fs/promises";

test.describe("Open pull requests", () => {
  test.setTimeout(30_000);

  test("should export open PRs to CSV", async ({ request }, testInfo) => {
    expect(
      process.env.FHUB_GITHUB_REPO,
      "FHUB_GITHUB_REPO must be set in owner/repository format",
    ).toMatch(/^[^/\s]+\/[^/\s]+$/);

    const pullRequests = await getOpenPRs(
      request,
      process.env.FHUB_GITHUB_REPO!,
    );
    const csv = toCsv(pullRequests);
    const outputPath = `test-results/tc4-open-prs-${testInfo.project.name}.csv`;

    await mkdir("test-results", { recursive: true });
    await writeFile(outputPath, csv, "utf8");
  });
});

async function getOpenPRs(
  request: APIRequestContext,
  repository: string,
): Promise<PullRequest[]> {
  const pullRequests: PullRequest[] = [];
  let page = 1;

  while (true) {
    const response = await request.get(
      `https://api.github.com/repos/${repository}/pulls`,
      {
        params: { state: "open", per_page: "100", page: String(page) },
        headers: { Accept: "application/vnd.github+json" },
      },
    );
    expect(
      response.ok(),
      `GitHub API request for page ${page} should succeed`,
    ).toBeTruthy();

    const pagePullRequests = (await response.json()) as PullRequest[];
    pullRequests.push(...pagePullRequests);

    if (pagePullRequests.length < 100) {
      return pullRequests;
    }

    page += 1;
  }
}

function toCsv(prs: PullRequest[]): string {
  return stringify(
    prs.map((pullRequest) => ({
      "PR name": pullRequest.title,
      "created date": pullRequest.created_at,
      author: pullRequest.user.login,
    })),
    {
      header: true,
      columns: ["PR name", "created date", "author"],
    },
  );
}

interface PullRequest {
  title: string;
  created_at: string;
  user: {
    login: string;
  };
}
