# Slopiquette

This is a personal project under AlduCor. Keep the tone useful, warm and non-accusatory. Follow docs/brief.md. Public release requires the owner's review of the private preview.

## UI

Use vercel-labs/ui (UI SDK), as requested by Aldu. Before changing components, follow its ui-sdk skill and read the installed version's `node_modules/@ui-sdk/web/docs/llms.txt`, then the relevant component pages. Do not inspect compiled dependency JavaScript. Use the Web Components adapter and per-component imports. Keep every control named and accessible through the agent bridge. Use action/valuechange events so agent actions and human actions share the same application logic.

Edit `src/app.js`, then run `npm run build` to generate `site/app.js`. Keep the built bundle committed so `site/` remains directly deployable to Cloudflare. Run checks and builds on kreef or CI, not on Aldu's Mac. Use `npm ci` with the lockfile. `npm run check` runs interface tests, builds the bundle and packages the skill.

Preserve the canonical skill at `skills/slopiquette/SKILL.md`. Native installation and public directory listing claims require real host verification.
