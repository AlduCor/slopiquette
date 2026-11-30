# Slopiquette

This is a personal project under AlduCor. Keep the tone useful, warm and non-accusatory. Follow PRODUCT.md and docs/brief.md. The current interface contract is docs/design.md. Do not add explanatory copy to compensate for missing behaviour. Public release requires the owner's review of the private preview.

## UI

Use vercel-labs/ui (UI SDK), as requested by Aldu. Before changing components, follow its ui-sdk skill and read the installed version's `node_modules/@ui-sdk/web/docs/llms.txt`, then the relevant component pages. Do not inspect compiled dependency JavaScript. Use the Web Components adapter and per-component imports for operable controls. The examples use React islands with official shadcn/ui primitives, Motion and Lucide as requested by Aldu; preserve the UI SDK control/agent bridge around them. Keep every control named and accessible through the agent bridge. Use action/valuechange events so agent actions and human actions share the same application logic.

Edit `site-template.html` and `locales/site.json` for page content; never hand-edit generated locale HTML. Edit `src/app.js` for interactions and `src/language.js` for negotiation/sharing. Then run `npm run build` to generate `site/app.js`. Keep the built bundle committed so `site/` remains directly deployable to Cloudflare. Run checks and builds on kreef or CI, not on Aldu's Mac. Use `npm ci` with the lockfile. `npm run check` runs interface tests, builds the bundle and packages the skill.

Preserve the canonical skill at `skills/slopiquette/SKILL.md`. Native installation and public directory listing claims require real host verification.
