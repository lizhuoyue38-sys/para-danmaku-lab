import {Simulator} from './index.js'
import assert from 'node:assert/strict'
import {setTimeout as wait} from 'node:timers/promises'
const a=new Simulator(), b=new Simulator()
for(let i=0;i<10000;i++)assert.deepEqual(a.send(),b.send())
assert.throws(()=>a.send('__proto__'))
for (const n of [0,NaN,601])assert.throws(()=>a.start(n))
assert.equal([...a.send('chat','','🐾'.repeat(200)).text].length,160)
let n=0
const off=a.onMessage(()=>n++)
a.start(600); a.start(600); await wait(350); a.pause()
assert(n>=2&&n<=4); const last=n; await wait(200); assert.equal(n,last)
off(); a.send();assert.equal(n,last);console.log('PASS deterministic x10000, validation, Unicode, start/pause/unsubscribe')