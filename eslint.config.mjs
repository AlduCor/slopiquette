import { readFileSync } from 'node:fs';
import { plugin as shadcn } from '@shadcn/lint';
import parser from '@typescript-eslint/parser';
// This hybrid site has authored CSS as well as Tailwind. Only declared CSS
// selectors are accepted as named classes; a new unknown JSX class still fails.
const css = readFileSync(new URL('./site/examples.css',import.meta.url),'utf8');
const namedClasses = [...new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(match=>match[1]))];
const rules = Object.fromEntries(Object.keys(shadcn.rules).map(name=>[`shadcn/${name}`,'error']));
export default [{
 files:['src/**/*.{js,jsx,ts,tsx}'],
 languageOptions:{parser,parserOptions:{ecmaFeatures:{jsx:true}}},
 plugins:{shadcn},
 settings:{shadcn:{componentImports:['^\\./components/'],note:'See docs/design.md and THIRD_PARTY_NOTICES.md.'}},
 rules:{...rules,'shadcn/no-unknown-classes':['error',{allow:namedClasses}],
  'shadcn/no-restyle':['error',{contracts:[
   {pattern:'^Card$',allow:['app-window']},
   {pattern:'^CardHeader$',allow:['window-bar']},
   {pattern:'^CardContent$',allow:['editor-document','chat-thread','email-body','design-canvas']},
   {pattern:'^CardFooter$',allow:['chat-compose','email-footer','document-history']},
   {pattern:'^Badge$',allow:['attachment']},
   {pattern:'^TypingAnimation$',allow:['message-typing']},
  ]}],
 },
}, {
 // Upstream component recipes, not permission for page-level arbitrary values.
 files:['src/components/ui/**/*.tsx','src/components/magicui/**/*.tsx'],
 rules:{'shadcn/no-arbitrary-values':['error',{allow:['grid-rows-[auto_auto]','has-data-[slot=card-action]:grid-cols-[1fr_auto]','transition-[color,box-shadow]','focus-visible:ring-[3px]','rotate-[-70deg]','tracking-[-0.02em]']}]},
}, {
 files:['src/components/magicui/pointer.tsx'],
 rules:{'shadcn/no-inline-styles':['error',{allowDynamicIdentifiers:['pointerStyle']}]},
}];
