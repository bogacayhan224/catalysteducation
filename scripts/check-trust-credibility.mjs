/* Node scripts/check-trust-credibility.mjs. Actual component renders with isolated
   locale/React boundaries; no network requests, API submissions or source mutations. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import ts from 'typescript';
let locale = 'tr';
const cache = new Map();
const messages = Object.fromEntries(['tr','en'].map(l => [l, JSON.parse(fs.readFileSync(`messages/${l}.json`, 'utf8'))]));
const jsx = (type, props) => ({type, props});
function translate(namespace) {
  const t = key => {
    const value = key.split('.').reduce((item, part) => item?.[part], messages[locale][namespace]);
    assert.notEqual(value, undefined, `Missing ${locale}:${namespace}.${key}`);
    return value;
  };
  t.raw = t;
  return t;
}
function load(request, parent = path.join(process.cwd(), 'src')) {
  if (request === 'react/jsx-runtime') return {jsx, jsxs:jsx, Fragment:'fragment'};
  if (request === 'next-intl/server') return {getLocale:async()=>locale,getTranslations:async ns=>translate(ns)};
  if (request === 'next-intl') return {useLocale:()=>locale,useTranslations:translate};
  if (request === 'react') return {useId:()=>'test-form',useState:initial=>[initial,()=>{}]};
  if (request === 'next/navigation') return {useRouter:()=>({push:()=>{throw Error('Unexpected navigation');}})};
  if (request === 'lucide-react') return new Proxy({}, {get:(_,key)=>key});
  if (['next/link','next/image'].includes(request)) return request;
  // Leaf sections are irrelevant to the diploma schema/default form regression.
  if (['@/components/sections/FAQ','@/components/sections/Process','@/lib/og'].includes(request)) return {};
  const base = request.startsWith('@/') ? path.join(process.cwd(),'src',request.slice(2)) : path.resolve(parent,request);
  const file = ['.ts','.tsx',''].map(ext=>base+ext).find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());
  assert.ok(file, `Unsupported module ${request}`);
  if (cache.has(file)) return cache.get(file);
  const exports = {}; cache.set(file,exports);
  const code = ts.transpileModule(fs.readFileSync(file,'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
  vm.runInNewContext(code,{exports,process:{env:{NODE_ENV:'production'}},require:next=>load(next,path.dirname(file))},{filename:file});
  return exports;
}
function nodes(value) {
  if (!value || typeof value !== 'object') return [];
  if (Array.isArray(value)) return value.flatMap(nodes);
  return [value,...nodes(value.props?.children)];
}
const config = load('@/lib/ossd-reliability');
const {FeaturedResearch} = load('@/components/sections/FeaturedResearch');
const {LeadForm} = load('@/components/sections/LeadForm');
const diplomaPage = load('@/app/(main)/[locale]/diploma/page').default;
const original = {...config.reliabilityPublication};
for (locale of ['tr','en']) {
  for (const [module, name] of [['TrustSection','TrustSection'],['AcademicReviewSection','AcademicReviewSection'],['DiplomaResponsibilities','DiplomaResponsibilities']]) {
    assert.ok(await load(`@/components/sections/${module}`)[name]());
  }
  const trust = nodes(await load('@/components/sections/TrustSection').TrustSection());
  assert.equal(trust.filter(n=>n.type==='h3').length,6);
  assert.ok(trust.some(n=>n.props?.href===`/${locale}/diploma#diploma-responsibilities-title`));
  assert.ok(trust.some(n=>n.props?.href==='https://www.ilc.org/'));
  const feature = nodes(await FeaturedResearch());
  assert.ok(feature.some(n=>n.props?.href === config.reliabilityPaths[locale]));
  assert.ok(feature.some(n=>n.type==='time' && n.props.dateTime===original.datePublished));
  const rendered = nodes(await diplomaPage());
  const schema = rendered.filter(n=>n.type==='script').map(n=>JSON.parse(n.props.dangerouslySetInnerHTML.__html)).find(s=>s['@type']==='Course');
  assert.equal(schema.provider.name,'TVO Independent Learning Centre (TVO ILC)');
  assert.equal(schema.inLanguage,'en');
  assert.equal(schema.hasCourseInstance.courseMode,'online');
  const forms = rendered.filter(n=>n.type===LeadForm);
  assert.equal(forms.length,2);
  assert.ok(forms.every(n=>n.props.defaultProgramType==='diploma'));
  const form = nodes(LeadForm({defaultProgramType:'diploma', requireEmail:true, requireGrade:true}));
  assert.ok(form.some(n=>n.type==='select' && n.props.value==='diploma'));
  assert.ok(!JSON.stringify(form).includes('(optional)'));
  const ids = new Set(form.map(n=>n.props?.id).filter(Boolean));
  assert.ok(form.filter(n=>n.type==='label' && n.props.htmlFor).every(n=>ids.has(n.props.htmlFor)));
}
config.reliabilityPublication.draft = true;
assert.equal(await FeaturedResearch(),null,'Draft research must not be advertised in production');
config.reliabilityPublication.draft = false;
config.reliabilityPublication.datePublished = null;
assert.equal(await FeaturedResearch(),null,'Missing publication date must fail closed');
Object.assign(config.reliabilityPublication,original);
console.log('PASS: actual featured rendering/draft gate, TR/EN dates/routes/translations, Course provider/language, both diploma defaults and accessible localized form fields.');
