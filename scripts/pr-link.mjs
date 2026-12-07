// Prints `url=<link>` for GitHub's compare page with the pull request's title and body filled in, so
// a maintainer opens the submission's PR in one click. Usage: node scripts/pr-link.mjs <branch> <title> <body-file>
import { readFileSync } from 'node:fs';

const [branch, title, bodyFile] = process.argv.slice(2);
const server = process.env.GITHUB_SERVER_URL ?? 'https://github.com';
const repo = process.env.GITHUB_REPOSITORY;
if (!branch || !title || !bodyFile || !repo) {
  console.error('usage: GITHUB_REPOSITORY=owner/repo node scripts/pr-link.mjs <branch> <title> <body-file>');
  process.exit(2);
}
// Browsers and GitHub cope with long URLs, but keep well clear of the ~8 KB where some proxies stop.
const body = readFileSync(bodyFile, 'utf8').slice(0, 5000);
const query = new URLSearchParams({ quick_pull: '1', title, body, labels: 'submission' });
console.log(`url=${server}/${repo}/compare/main...${encodeURIComponent(branch)}?${query}`);
