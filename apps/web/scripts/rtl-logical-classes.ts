/**
 * Codemod: rewrite physical Tailwind direction utilities (ml-, pr-, left-, text-right, border-l, rounded-tr…)
 * to their logical equivalents (ms-, pe-, start-, text-end, border-s, rounded-se…) so layouts mirror correctly
 * under `dir="rtl"`.
 *
 * Usage: pnpm --filter @formbricks/web exec tsx scripts/rtl-logical-classes.ts [--check] [paths...]
 *   --check  report files that still contain physical classes and exit 1 instead of rewriting.
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const VALUE = String.raw`(?:\d+(?:\.\d+)?|\d+\/\d+|px|auto|full|\[[^\]\s"'\x60]+\])`;
const RADIUS = String.raw`(?:none|xs|sm|md|lg|xl|2xl|3xl|4xl|full|\[[^\]\s"'\x60]+\])`;

/** Ordered: longer prefixes first so `rounded-tl` is handled before `rounded-l`. */
const RULES: { from: string; to: string; value: string | null; optional?: boolean }[] = [
  { from: "rounded-tl", to: "rounded-ss", value: RADIUS, optional: true },
  { from: "rounded-tr", to: "rounded-se", value: RADIUS, optional: true },
  { from: "rounded-bl", to: "rounded-es", value: RADIUS, optional: true },
  { from: "rounded-br", to: "rounded-ee", value: RADIUS, optional: true },
  { from: "rounded-l", to: "rounded-s", value: RADIUS, optional: true },
  { from: "rounded-r", to: "rounded-e", value: RADIUS, optional: true },
  {
    from: "border-l",
    to: "border-s",
    value: String.raw`(?:\d+|\[[^\]\s"'\x60]+\]|[a-z]+(?:-\d+)?(?:\/\d+)?)`,
    optional: true,
  },
  {
    from: "border-r",
    to: "border-e",
    value: String.raw`(?:\d+|\[[^\]\s"'\x60]+\]|[a-z]+(?:-\d+)?(?:\/\d+)?)`,
    optional: true,
  },
  { from: "text-left", to: "text-start", value: null },
  { from: "text-right", to: "text-end", value: null },
  { from: "ml", to: "ms", value: VALUE },
  { from: "mr", to: "me", value: VALUE },
  { from: "pl", to: "ps", value: VALUE },
  { from: "pr", to: "pe", value: VALUE },
  { from: "left", to: "start", value: VALUE },
  { from: "right", to: "end", value: VALUE },
];

/**
 * Positions used for centering (`left-1/2 -translate-x-1/2`) are left alone: `translate-x` is physical,
 * so flipping only the inset would push the element off-centre in RTL.
 */
const CENTERING = /^-?(left|right)-(1\/2|\[50%\])$/;

// A class token starts after whitespace, a quote/backtick, `{`, or a variant colon (`md:`, `hover:`).
// Tokens already scoped with `ltr:`/`rtl:` are deliberate per-direction styles and are skipped.
const BOUNDARY = String.raw`(?<=^|[\s"'\x60{:(])(?<!(?:ltr|rtl):(?:[\w-]+:)*)`;
// …and ends before whitespace, a quote/backtick, or `}`/`)`/`,`.
const END = String.raw`(?=$|[\s"'\x60}),])`;

const valuePattern = (rule: (typeof RULES)[number]): string => {
  if (!rule.value) return "()";
  return rule.optional ? `(?:-(${rule.value}))?` : `-(${rule.value})`;
};

const compiled = RULES.map((rule) => ({
  ...rule,
  regex: new RegExp(`${BOUNDARY}(!?-?)${rule.from}${valuePattern(rule)}${END}`, "g"),
}));

/** Pure transform; exported for tests. */
export const toLogicalClasses = (source: string): string => {
  let out = source;
  for (const rule of compiled) {
    out = out.replace(rule.regex, (match: string, sign: string, value: string | undefined) => {
      if (CENTERING.test(match.replace(/^!/, ""))) return match;
      return `${sign}${rule.to}${value ? `-${value}` : ""}`;
    });
  }
  return out;
};

const SKIP_DIRS = new Set(["node_modules", ".next", "email", "__mocks__"]);

/**
 * Files whose left/right classes are intentionally physical:
 * - sheet/sidebar pair insets with physical `side="left|right"` props and slide animations;
 * - client-logo and the look-settings skeleton mirror the survey widget's placement on the customer's site;
 * - the enterprise page's decorative glow mixes insets with a physical `-translate-x`;
 * - survey-container places the widget on the customer's page; language-switch and element-error already branch on `dir`.
 */
const SKIP_FILES = new Set([
  "modules/ui/components/sheet/index.tsx",
  "modules/ui/components/sidebar/index.tsx",
  "modules/ui/components/client-logo/index.tsx",
  "modules/workspaces/settings/look/loading.tsx",
  "organizations/[organizationId]/settings/enterprise/page.tsx",
  "surveys/src/components/wrappers/survey-container.tsx",
  "surveys/src/components/general/language-switch.tsx",
  "survey-ui/src/components/general/element-error.tsx",
]);

const collectFiles = (target: string, acc: string[] = []): string[] => {
  const stats = statSync(target);
  if (stats.isFile()) {
    const isSkipped = [...SKIP_FILES].some((skip) => target.endsWith(skip));
    const isTestOrStory = /\.(test|stories)\.tsx$/.test(target);
    if (target.endsWith(".tsx") && !isTestOrStory && !isSkipped) acc.push(target);
    return acc;
  }
  for (const entry of readdirSync(target)) {
    if (SKIP_DIRS.has(entry)) continue;
    collectFiles(path.join(target, entry), acc);
  }
  return acc;
};

const run = () => {
  const args = process.argv.slice(2);
  const check = args.includes("--check");
  const targets = args.filter((a) => a !== "--check");
  const roots =
    targets.length > 0
      ? targets
      : ["app", "modules", "../../packages/surveys/src", "../../packages/survey-ui/src"];

  const changed: string[] = [];
  for (const file of roots.flatMap((root) => collectFiles(root))) {
    const source = readFileSync(file, "utf8");
    const next = toLogicalClasses(source);
    if (next === source) continue;
    changed.push(file);
    if (!check) writeFileSync(file, next);
  }

  console.log(`${check ? "Files with physical direction classes" : "Rewrote"}: ${changed.length}`);
  changed.forEach((f) => console.log(`  ${f}`));
  if (check && changed.length > 0) process.exit(1);
};

if (process.argv[1]?.endsWith("rtl-logical-classes.ts")) run();
