export interface VercelRequest{method?:string;body?:any;headers:Record<string,string|string[]|undefined>;socket:{remoteAddress?:string}}
export interface VercelResponse{setHeader(name:string,value:string):void;status(code:number):this;json(body:unknown):this;end():this}
