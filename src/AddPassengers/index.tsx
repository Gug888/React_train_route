import React from "react";
import { Passengeres } from "../ShowPass";
import { Form, useForm } from "react-hook-form";
import { Passenger, Train } from "../type";
import styled from 'styled-components'
import { TeForm } from "../style";

interface Type{
    addPas:Function
    journey:Train[]

}
export const AddPass:React.FC<Type>=React.memo(({addPas,journey}:Type):JSX.Element=>{
    const {register,reset,handleSubmit,formState:{errors}}=useForm<Passenger>()
    const savier=(obj:Passenger)=>{
        addPas(obj)
        reset()
    }
    return(<div>
        <h2 style={{color:'#994758',fontFamily:'cursive'}}>Add Passenger</h2>
       <TeForm onSubmit={handleSubmit(savier)}>
       <input type="text" placeholder="passenger name.." {...register('name',{required:'enter passenger name',
    pattern:{
        value:/^[a-zA-z]+$/,
        message:'enter text'
    },
    minLength:{
        value:4,
        message:'text was short'
    }
    })}/>
    {errors.name&&<strong style={{color:'red'}}>{errors.name?.message}</strong>}
            <input type="text" placeholder="phone.." {...register('phone',{required:"enter phone",
        pattern:{
            value:/^[0-9]+$/,
            message:'enter number'
        },
        minLength:{
            value:5,
            message:'phone number was short'
        }
    })}/>
    {errors.phone&&<strong style={{color:'red'}}>{errors.phone?.message}</strong>}
            <select {...register('trainId',{required:"choose train number"})} >
                <option hidden>choose Train..</option>
                {journey.map(elm=>{
                    return(<option key={elm.id} value={elm.train_number}>{elm.train_number}</option>)
                })}
            </select>
            <button>Save</button>
       </TeForm>
        
    </div>)
})