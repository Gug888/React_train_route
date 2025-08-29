import React from "react";
import { Passenger } from "../type";
import { MyDiv, MyTable } from "../style";
import styled from 'styled-components'


interface Type{
pass:Passenger[]
}
export const Passengeres:React.FC<Type>=React.memo(({pass}:Type):JSX.Element=>{
    return(<MyDiv>
        <h1 style={{letterSpacing:"5px",fontFamily:"cursive",color:'purple'}}>ShowPass</h1>

        <MyTable theme={{main:'orange'}}>
            <thead>
               <tr>
               <th>Passenger Name</th>
                <th>Phone Number</th>
                <th>trainId </th>
               </tr>
            
            </thead>
            <tbody>
                {pass.map(ele=>{
                    return(<tr key={ele.id}>
                        <td>{ele.name}</td>
                        <td>{ele.phone}</td>
                        <td>{ele.trainId}</td>

                    </tr>)
                })}
            </tbody>
        </MyTable>
    </MyDiv>)
})