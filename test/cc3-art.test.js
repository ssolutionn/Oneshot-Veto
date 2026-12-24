import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../veto.js',import.meta.url),'utf8');
const teams = JSON.parse(readFileSync(new URL('../assets/teams/teams.json',import.meta.url)));
function checkArt(code, context, target, expected) {
  let image;
  const element = {textContent:'fallback',classList:{add(){}},replaceChildren(img){this.content=img;}};
  runInNewContext(code,{...context,[target]:element,Image:class {constructor(){image=this;}}});
  // An unavailable image must leave the original logo or button text intact.
  assert.equal(element.content, undefined);
  if (!expected) return assert.equal(image,undefined);
  assert.equal(image.src,'/assets/cc3/'+expected+'.webp');
  assert.equal(readFileSync(new URL('..'+image.src,import.meta.url)).toString('ascii',8,12),'WEBP');
  image.onload();
  assert.equal(element.content,image);
}
test('coin artwork follows the team, with existing logo fallback',()=>{
  const code=source.slice(source.indexOf('const coin = {'),source.indexOf('mapLogos[team] ='));
  for(const name of ['WW','LUNTIKI','Nemesis','Y27','Aces']){
    checkArt(code,{file:teams[name],names:[name],team:0},'face',name==='Aces'?null:name.toUpperCase());
  }
});
test('CT and T load distinct artwork and retain fallback until loaded',()=>{
  const code=source.split('el.dataset.side = side;')[1].split('actions.push(el)')[0];
  for(const side of ['CT','T']) checkArt(code,{side},'el',side==='CT'?'CT-blue':'T');
});
