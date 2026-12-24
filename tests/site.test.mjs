import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';
const dist = resolve('dist');
const pages = ['index.html','about/index.html','architecture/index.html','resume/index.html','blog/index.html','404.html'];
const htmlFiles = (dir) => readdirSync(dir, { withFileTypes:true }).flatMap(e=>e.isDirectory()?htmlFiles(join(dir,e.name)):extname(e.name)==='.html'?[join(dir,e.name)]:[]);
for (const page of pages) test('route '+page,()=>{
  const html=readFileSync(join(dist,page),'utf8');
  assert.match(html, /<html lang="en"/i);
  assert.match(html, /<title>[^<]+<\/title>/i);
  assert.match(html, /<meta name="description" content="[^"]+/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/rootslk\.github\.io\//i);
  assert.match(html, /id="main"/);
  assert.match(html, /Skip to content/);
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,'exactly one H1');
});
test('sitemap, RSS, robots and all local assets/links resolve',()=>{
  ['rss.xml','robots.txt','sitemap-index.xml','favicon.svg','assets/share.svg'].forEach(f=>assert.ok(existsSync(join(dist,f)),f));
  const errors=[];
  for (const file of htmlFiles(dist)){
    const html=readFileSync(file,'utf8');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)){
      const raw=m[1]; if(raw.startsWith('//'))continue;
      const p=decodeURIComponent(raw).replace(/^\//,'');
      const candidates=[join(dist,p),join(dist,p,'index.html')];
      if(!candidates.some(c=>existsSync(c)))errors.push(file+': '+raw);
    }
  }
  assert.deepEqual(errors,[]);
});
test('site has no private workspace paths or draft-only marker',()=>{
  for(const file of htmlFiles(dist)){
    const html=readFileSync(file,'utf8');
    assert.doesNotMatch(html, /D:\\PROJECTS|C:\\Users\\|rootslk\/agentmesh(?:-docs)?|PRIVATE_DRAFT_ONLY|needs-review-draft/i);
  }
  const rss=readFileSync(join(dist,'rss.xml'),'utf8');
  assert.doesNotMatch(rss,/PRIVATE_DRAFT_ONLY|needs-review-draft/i);
});
test('404 avoids indexing',()=>assert.match(readFileSync(join(dist,'404.html'),'utf8'), /noindex,follow/));
