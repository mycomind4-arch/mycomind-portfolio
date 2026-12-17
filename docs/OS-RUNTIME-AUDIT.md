# MycoMind Universal OS Runtime — implementation audit

Updated: 2026-12-15

## Direction

The portfolio is the catalog, launcher, and account-level entry point. A shared OS runtime should load versioned system packages rather than creating a separate application for every prompt pack.

A system package must eventually include stable ID, title, version, maturity, source references, permissions, stages, dependencies, prompts, user input and output schemas, source/citation requirements, validation checks, safety scope, human approval gates, provider requirements, cost limits, session persistence, export formats, and revision history.

## Existing Ruthless Problem Solver source

Canonical repository: https://github.com/mycomind4-arch/ruth-solv-flow

The repository already contains a React application, Supabase database integration, Edge Functions, and structured problem intake, AI-assisted root-cause analysis, solution generation and scoring, execution-plan generation and task management, risk monitoring and kill-switch UI, AI coaching, and FairProcess case import.

The AI helper routes through Cloudflare Workers AI from Supabase Edge Functions. The repository README names @cf/meta/llama-3.3-70b-instruct-fp8-fast as its default model and expects CF_ACCOUNT_ID and CF_API_TOKEN as Supabase Edge Function secrets.

## Blocking findings — do not expose as production yet

1. src/hooks/useAuth.tsx is a stub: it returns a hard-coded anonymous user and fake sign-in/sign-up functions.
2. src/App.tsx redirects /auth to /dashboard, so the current route tree does not enforce a real login gate.
3. supabase/config.toml sets verify_jwt = false for all listed Edge Functions.
4. The repository config references Supabase project cogkmjbmidyuqekigmxk; that project was not present in the connected Supabase account's project list during this audit.
5. .env.example contains placeholders for the Supabase URL/key and Cloudflare AI credentials; no deployable configuration was available in the repository.
6. The README itself labels the app a prototype and calls out missing persistence verification, authorization/RLS tests, prompt-injection controls, rate/cost limits, deterministic scoring, automated tests, and a deployment/retention runbook.
7. The Cloudflare account has a ruth-solv-flow Worker script record, but it has no deployment ID and is not a Pages project. It is not a usable live app URL.
8. The five original Drive documents are inventoried but have not yet been imported and reconciled with the code.

## Current portfolio pilot

/ os / ruthless-problem-solver (without spaces in the actual route) is a local manual-handoff workbench. It saves a draft session in browser local storage and exports Markdown. Its stage prompts are explicitly scaffolding, not a replacement for the canonical repository's embedded system prompts.

## Integration sequence

1. Recover the five source documents and compare them with the existing app's prompt instructions.
2. Reconnect the canonical Supabase project or establish an explicitly approved new project; do not create a paid resource without cost review.
3. Restore real Supabase Auth and route guards; validate ownership-based RLS on every user-owned table.
4. Re-enable JWT verification and add per-user authorization to Edge Functions; remove wildcard CORS where credentials are required.
5. Audit all privileged functions, especially risk monitoring and any auto-execution behavior.
6. Verify Cloudflare Workers AI credentials, model availability, rate limits, and cost caps.
7. Integrate the hardened application into the portfolio behind a protected launcher or shared authenticated shell.
8. Add end-to-end tests for intake → analysis → solution → execution → monitoring, including isolation between users.
9. Only then mark the OS production-ready.

## Other inventoried systems

The registry tracks 16 Drive-origin OS collections. They remain source-pending until original material is recovered. A catalog entry or a prompt scaffold is not a functional OS.


## Deeper backend security audit — 2026-12-15

Repository state inspected: default branch `main`, latest tree commit `c0d1862d5fac26f853d3b03d1103b1aa82a11e2e`.

### Confirmed high-priority findings

- The public AI functions `analyze-problem`, `generate-solutions`, `generate-execution-plan`, `public-analyze`, and `ai-coach` contain no visible caller authentication check in their current handlers. Their config also disables platform JWT verification. This leaves expensive AI execution reachable without a verified user identity or visible per-user quotas.
- `civic-deep-analysis` checks for an Authorization header and initializes an anon-key client with that header, but the inspected save payload hard-codes `created_by: 'anonymous'`. That is incompatible with ownership-based RLS and does not associate the analysis with the verified caller. The exact handler should be repaired only after the correct project and expected access model are restored.
- `import-fairprocess-case` uses the service-role key for database writes and hard-codes `user_id: 'anonymous'` in the imported problem. A service-role client bypasses RLS, so the function itself must validate the caller, derive the real user ID from a verified JWT, and enforce ownership before performing privileged writes. The repository comments say auth is required, but the current implementation must be verified and corrected before use.
- `analyze-risks` uses a service-role client. It checks for an Authorization header, but the code needs a verified user identity and an explicit ownership check on the supplied task/problem IDs before any privileged query or write. Presence of a header alone is not authentication.
- The initial migration defines `public.has_role` as SECURITY DEFINER. It is used by RLS policies; review its EXECUTE grants and narrow its callable surface, since the helper accepts an arbitrary user ID. Do not expose it as a general-purpose public role oracle.
- The civic-analyses migration's admin policy queries `profiles.role`, but the initial profiles table has no `role` column; roles are stored in `user_roles`. This is a schema inconsistency and likely migration/policy creation blocker that must be resolved in a reviewed migration.
- The civic-analyses admin policy uses a broad `FOR ALL` policy with no explicit role target. Replace it with a policy that uses the actual role table and explicitly targets authenticated callers, after testing the intended admin model.
- All functions currently use wildcard CORS. For credentialed, authenticated endpoints, restrict allowed origins to the real portfolio/app origins. CORS is not authentication, but wildcard access unnecessarily broadens browser access.
- AI request handlers have no visible durable per-user rate/cost limit in the inspected function code. Their error responses mention rate limits/credits, but that is not evidence that quotas are enforced. Add server-side limits, request-size ceilings, provider budget ceilings, and abuse telemetry before opening public access.

### Existing data model and policy review notes

- The first migration enables RLS on profiles, user_roles, problems, solutions, tasks, kill_switch_logs, and kpis and defines ownership policies through the problem → solution → task relationships.
- Later migrations add coach_conversations, page_views, FairProcess provenance columns, and civic_analyses. The civic_analyses policy mismatch must be corrected before assuming the migration chain can be applied cleanly.
- `page_views` intentionally permits anonymous inserts and admin-only reads. Before production, minimize or avoid collecting raw user-agent/referrer values unless there is a clear retention and privacy policy; protect the insert endpoint from abuse.
- The codebase has a real multi-stage product and a meaningful RLS foundation, but the current disabled-auth app shell and Edge Function configuration bypass the intended security model.

### Safe next step

Do not patch the remote project or deploy. First restore access to the exact Supabase project referenced by the canonical repo, inspect its live schema/migration history and function secrets, then reconcile live state with the repository migrations. Only after that should we make a dedicated security-fix branch with tests for identity verification, cross-user access denial, admin authorization, and AI quotas. No new paid resources have been created.


### Additional source-level blockers confirmed

- `analyze-risks/index.ts` calls `createClient` and references `authHeader`, but neither is declared/imported in the inspected file. This is a compile/runtime blocker, not just an authorization design gap.
- `civic-deep-analysis/index.ts` and `import-fairprocess-case/index.ts` contain dangling authorization checks/references in the current source excerpt; the referenced `authHeader` is not declared in the handler. These functions need a clean rewrite around explicit token extraction and `auth.getUser(token)`, not a superficial config toggle.
- `import-fairprocess-case` constructs the privileged database client before any verifiable caller identity is established. Even after repairing syntax, this order must be reversed: authenticate caller, authorize the FairProcess case, then use a narrowly scoped privileged write path with the verified user ID.
- The codebase's risk monitor accepts an `autoExecute` request flag. Treat this as a high-impact behavior: default it off, require a separate explicit server-side permission and confirmation record, and test that an AI-generated recommendation cannot independently execute consequential actions.

These findings increase the priority of restoring the source build and security model before integration. No source code in the canonical repository was changed during this audit.
