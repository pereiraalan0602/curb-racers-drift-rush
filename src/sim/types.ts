export type Vec={x:number;y:number};
export type TrackId='downtown'|'boardwalk'|'alleyway';
export type InputState={throttle:number;steer:number;brake:boolean;drift:boolean;boost:boolean};
export type CarSpec={name:string;speed:number;drift:number;turbo:number;handling:number};
export type Car={id:number;name:string;ai:boolean;pos:Vec;vel:Vec;angle:number;speed:number;driftCharge:number;combo:number;comboTimer:number;turbo:number;boosting:number;lap:number;checkpoint:number;progress:number;finished:boolean;finishTime:number;offroad:number;respawns:number;spec:CarSpec;paint:string;wheel:number};
export type Track={id:TrackId;name:string;subtitle:string;points:Vec[];width:number;boosts:number[];obstacles:Vec[];decorSeed:number};
export type RaceState={track:Track;cars:Car[];elapsed:number;phase:'countdown'|'racing'|'finished'|'paused';countdown:number;playerId:number;lapTarget:number;lastCheckpoint:number;};