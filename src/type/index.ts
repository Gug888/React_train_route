import { type } from "os";
import React from "react";

export type Train={
    id:number;
    train_number:number; 
    passengers_count:number;
    from_country:string;
    to_country:string;
    start_time:number;
    ticket_price:number
}

export type Passenger={
    id:number;
    name:string;
    phone:number;
    trainId:number
}
export type Zang={
    
}