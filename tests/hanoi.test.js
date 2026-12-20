const {test} = require('node:test');
const assert = require('node:assert/strict');
const {solve,measure} = require('../hanoi.js');

for (let n=1; n<=20; n++) {
  test('Dua metode sah, minimum, dan berakhir di C untuk n=' + n, () => {
    const target = Array.from({length:n}, (_,i) => n-i);
    let reference;
    for (const mode of ['iteratif','rekursif']) {
      const model = [target.slice(),[],[]], path = [];
      let steps = 0;
      const result = solve(n, mode, (a,b,item) => {
        assert.ok(a!==b && item>0);
        assert.equal(model[a].pop(), item);
        assert.ok(!model[b].length || model[b].at(-1)>item);
        model[b].push(item);
        if (n<=10) path.push([a,b,item]);
        steps++;
      });
      assert.equal(steps, 2**n-1);
      assert.equal(result.count, steps);
      assert.deepEqual(result.racks, [[],[],target]);
      assert.deepEqual(model, result.racks);
      if (reference) assert.deepEqual(path, reference);
      reference = path;
    }
  });
}
test('Input tidak sah ditolak',()=>{
  for(const n of [0,-1,1.5,21,NaN,'3',Infinity]) assert.throws(()=>solve(n,'iteratif'), RangeError);
  assert.throws(()=>solve(3,'lain'),TypeError);
});
test('Median, batch dan satuan',()=>{
  const r = measure(8);
  assert.equal(r.moves,255);
  for (const m of ['iteratif','rekursif']) {
    assert.equal(r.samples[m].length,9);
    assert.ok(r[m]>0);
    assert.equal(r[m],[...r.samples[m]].sort((a,b)=>a-b)[4]);
  }
});
