import { mkdirSync, writeFileSync } from "node:fs";
const text = `ROLE: Senior TS engineer, production not demo. Build [APP] for [USERS]: [JOBS]; stack [FRAMEWORK/DB], [AUTH/DEPLOY].
1 CONTRACT: assumptions, data model, states (loading/empty/error/success), edge cases. Ambiguous? safest default, proceed. No TODO/mock shipped.
2 TYPES: strict+noImplicitAny+exactOptionalPropertyTypes; zero any/@ts-ignore/unchecked as/!. Validate input at boundary (zod); discriminated unions, readonly types.
3 ERRORS: Result<T,E> in core, throws at boundaries; handle failure/timeout/cancel; actionable user msg, cause logged, never swallow/log secrets.
4 BUILD+TEST: pure core, thin adapters, one job/file, justify deps, accessible UI. Unit+integration+e2e, regression per bug.
5 VERIFY LOOP till green: tsc --noEmit; lint --max-warnings=0; format; tests; prod build; run+smoke [FLOWS], check console/network. Fix root cause, never weaken gates.
PROOF: commands+exit codes, test counts, build result, files, limits. Red = NOT SHIPPED + blocker. Reuse: swap [ ], gates fixed.`;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
console.log(text);
