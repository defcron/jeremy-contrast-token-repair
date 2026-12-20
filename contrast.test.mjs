import test from 'node:test';
import assert from 'node:assert/strict';
import {parseHex,hex,contrast,repair} from './contrast.mjs';
test('hex parsing and validation',()=>{assert.equal(hex(parseHex('#AABBCC')),'#aabbcc');assert.throws(()=>parseHex('#123'));});
test('black and white have 21 to 1 contrast',()=>assert.equal(contrast([0,0,0],[255,255,255]),21));
test('passing colors remain unchanged',()=>assert.deepEqual(repair([0,0,0],[255,255,255]),[0,0,0]));
test('repairs on light and dark backgrounds pass',()=>{
  for (const bg of [[255,255,255],[0,0,0],[120,120,120]]) {
    const fixed=repair([128,128,128],bg,4.5);
    assert.ok(fixed && contrast(fixed,bg)>=4.5);
  }
});
test('impossible target and invalid target',()=>{assert.equal(repair([120,120,120],[120,120,120],7),null);assert.throws(()=>repair([0,0,0],[255,255,255],2));});
