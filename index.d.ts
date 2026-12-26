export type Kind='chat'|'gift'|'guard'|'sc'
export type Message=Readonly<{id:number;kind:Kind;name:string;text:string}>
export declare class Simulator {
 constructor(seed?:number)
 onMessage(fn:(event:Message)=>void):()=>void
 send(kind?:Kind,name?:string,text?:string):Message
 start(perMinute?:number):void
 pause():void
}