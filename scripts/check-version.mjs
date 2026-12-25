import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('..', import.meta.url);
const packagePath = new URL('./package.json', root);
const sitePath = new URL('./src/data/site.ts', root);

const semverPattern = /^(\d+)\.(\d+)\.(\d+)$/;

function readText(url) {
  return fs.readFileSync(url, 'utf8');
}

function readCurrentVersion() {
  const packageJson = JSON.parse(readText(packagePath));
  const siteMatch = readText(sitePath).match(/\n\s*version:\s*['"]([^'"]+)['"]/);
  if (!siteMatch) throw new Error('src/data/site.ts does not define siteMeta.version');
  return { packageVersion: packageJson.version, siteVersion: siteMatch[1] };
}

function parseVersion(version, label) {
  const match = version?.match(semverPattern);
  if (!match) throw new Error(`${label} must use MAJOR.MINOR.PATCH, received: ${version}`);
  return match.slice(1).map(Number);
}

function compareVersions(left, right) {
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return left[index] > right[index] ? 1 : -1;
  }
  return 0;
}

function versionAt(ref, file) {
  try {
    return execFileSync('git', ['show', `${ref}:${file}`], { encoding: 'utf8' });
  } catch {
    return null;
  }
}

function readVersionAt(ref) {
  const packageText = versionAt(ref, 'package.json');
  const siteText = versionAt(ref, 'src/data/site.ts');
  if (!packageText || !siteText) return null;
  const packageJson = JSON.parse(packageText);
  const siteMatch = siteText.match(/\n\s*version:\s*['"]([^'"]+)['"]/);
  if (!siteMatch) return null;
  return { packageVersion: packageJson.version, siteVersion: siteMatch[1] };
}

const current = readCurrentVersion();
const currentPackage = parseVersion(current.packageVersion, 'package.json version');
const currentSite = parseVersion(current.siteVersion, 'siteMeta.version');

if (current.packageVersion !== current.siteVersion) {
  throw new Error(`Version mismatch: package.json=${current.packageVersion}, siteMeta.version=${current.siteVersion}`);
}

const argumentIndex = process.argv.indexOf('--against');
const baseRef = argumentIndex >= 0 ? process.argv[argumentIndex + 1] : process.env.VERSION_BASE_REF;
if (baseRef && !/^0+$/.test(baseRef)) {
  const previous = readVersionAt(baseRef);
  if (!previous) throw new Error(`Cannot read version metadata at git ref ${baseRef}`);
  const previousPackage = parseVersion(previous.packageVersion, `${baseRef}:package.json version`);
  const previousSite = parseVersion(previous.siteVersion, `${baseRef}:siteMeta.version`);
  if (previous.packageVersion !== previous.siteVersion) {
    throw new Error(`Previous version mismatch at ${baseRef}: package.json=${previous.packageVersion}, siteMeta.version=${previous.siteVersion}`);
  }
  if (compareVersions(currentPackage, previousPackage) <= 0 || compareVersions(currentSite, previousSite) <= 0) {
    throw new Error(`Version must increase from ${previous.packageVersion} to ${current.packageVersion} before upload`);
  }
}

console.log(`Version policy passed: website v${current.packageVersion}`);
