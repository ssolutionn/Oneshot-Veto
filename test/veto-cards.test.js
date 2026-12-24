import test from 'node:test';
import assert from 'node:assert/strict';
import {arrangeCards, adminReport} from '../assets/veto-cards.js';

test('BO3 picks stay centered through late bans and a restored board', () => {
  const board = [...'ABCDEFG'].map(map => ({map,status:'open'}));
  const order = new Map();
  assert.deepEqual(arrangeCards(board,order,'BO3'),board);
  for (const [i,map] of [...'GFEDCB'].entries()) {
    order.set(map,i+1);
    board.find(c=>c.map===map).status = [2,3].includes(i) ? 'pick' : 'ban';
    const sorted = arrangeCards(board,order,'BO3');
    assert.equal(sorted[i].map,map);
    if(i>=3) assert.deepEqual(sorted.slice(2,4).map(c=>c.map),['E','D']);
  }
  assert.equal(arrangeCards(board,order,'BO3').at(-1).map,'A');
});

test('English copy includes the match once, with optional schedule stage', () => {
  const raw = 'WW vs LUNTIKI\n\nWW removed Cache';
  assert.equal(adminReport('', 'Final', 'BO3'),'');
  for (const [stage,en] of [['Полуфинал 2','Semifinal 2'],['Группа A','Group A'],['Grand Final','Grand Final'],['','']]) {
    assert.equal(adminReport(raw,stage,'BO3'), 'Map Veto\n'+(en ? en+'\n':'')+'WW vs LUNTIKI · BO3\n\nWW removed Cache');
  }
});
