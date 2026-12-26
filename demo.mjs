import {Simulator} from './index.js'
const sim=new Simulator(42)
sim.onMessage(message=>console.log(JSON.stringify(message)))
for(const kind of ['chat','gift','guard','sc'])sim.send(kind)