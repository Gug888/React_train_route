import React from "react";
import { Train } from "../type";
import styled from 'styled-components'
import { MyDiv, MyTable } from "../style";

interface Type {
    journey: Train[]
    del:Function
}
export const Trains: React.FC<Type> = React.memo(({ journey,del }: Type): JSX.Element => {
    return (<MyDiv>
        <h1 style={{letterSpacing:"5px",fontFamily:"cursive",color:'bisque'}}>ShowTrain</h1>
        <MyTable theme={{main:'orange'}}>
            <thead>
                <tr>
                    <th>Trains Number</th>
                    <th>Passenger count</th>
                    <th>From Country</th>
                    <th>To Country</th>
                    <th>Start Time</th>
                    <th>Ticket</th>
                    <th>button</th>
                </tr>
            </thead>
            <tbody>
                {journey.map(el => {
                    return (<tr key={el.id}>
                        <td>{el.train_number}</td>
                        <td>{el.passengers_count}</td>
                        <td>{el.from_country}</td>
                        <td>{el.to_country}</td>
                        <td>{el.start_time}</td>
                        <td>{el.ticket_price}</td>
                        <td><button onClick={()=>del(el.id)}>Del</button></td>
                    </tr>)
                })}
            </tbody>

        </MyTable>
    </MyDiv>)
})