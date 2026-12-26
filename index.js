// Same four event types as the Para studio preview. No live platform dependencies.
const samples = {
 chat:['这片风景好适合当壁纸！','晚上好，今天也来啦','画面好清晰 🌿','这首背景音乐好好听','前排打卡！','刚刚那段太精彩了'],
 gift:['送出 星星 × 5','送出 小花 × 10','送出 热气球 × 1'],
 guard:['开通 舰长 · 1 个月','续费 舰长 · 3 个月'],
 sc:['¥30  今天也要加油呀！','¥50  期待下次直播！']
}
const names=['橘子汽水','青空','晚风来信','小熊同学','月亮邮差','林间鹿','雾岛','西柚']
export class Simulator {
  #seed; #id=0; #timer=null; #listeners=new Set()
  constructor(seed=42){ this.#seed=seed>>>0 }
  #pick(list){
    this.#seed=(Math.imul(1664525,this.#seed)+1013904223)>>>0
    return list[Math.floor(list.length*this.#seed/4294967296)]
  }
  onMessage(fn){
    if(typeof fn!=='function')throw TypeError('listener')
    this.#listeners.add(fn)
    return ()=>this.#listeners.delete(fn)
  }
  send(kind,name='',text=''){
    if(kind===undefined)kind=this.#pick(['chat','chat','gift','chat','guard','sc','chat'])
    if(!Object.hasOwn(samples,kind))throw RangeError('kind')
    const trim=(v,n)=>Array.from(String(v).trim()).slice(0,n).join('')
    const event=Object.freeze({id:++this.#id,kind,name:trim(name,20)||this.#pick(names),text:trim(text,160)||this.#pick(samples[kind])})
    for(const fn of [...this.#listeners])fn(event)
    return event
  }
  start(perMinute=30){
    if(!Number.isFinite(perMinute)||perMinute<1||perMinute>600)throw RangeError('1..600')
    this.pause()
    this.#timer=setInterval(()=>this.send(),60000/perMinute)
  }
  pause(){clearInterval(this.#timer);this.#timer=null}
}