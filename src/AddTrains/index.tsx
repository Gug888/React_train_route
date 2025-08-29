import React from "react";
import { Train} from "../type";
import { useForm } from "react-hook-form";
import {  TeForm } from "../style";

interface Type{
addTrainss:Function
cities:string[]
}
export const AddTrain:React.FC<Type>=React.memo(({addTrainss,cities}:Type):JSX.Element=>{


    const {register,handleSubmit,reset,formState:{errors}}=useForm<Train>();
    const add=(data:Train)=>{
            addTrainss(data)
            reset()

    }

    return(<div>
        <h2 style={{color:'#994758',fontFamily:'cursive',letterSpacing:'2px'}}>Add Train</h2>
       <TeForm  onSubmit={handleSubmit(add)}>
       <input type="text" placeholder="train number.." {...register('train_number',{required:'train number',
    pattern:{
        value:/^[0-9]+$/,
        message:'enter number'
    },
    
    maxLength:{
        value:1,
        message:'max value 9'
    }})}/>
    {errors.train_number&&<small style={{color:'red'}}>{errors.train_number?.message}</small>}
            <input type="text" placeholder="passenger count.." {...register("passengers_count",{required:'enter number',
        pattern:{
            value:/^[1-9]+$/,
            message:'enter number'
        },})}/>
        {errors.passengers_count&&<small style={{color:'red'}}>{errors.passengers_count?.message}</small>}
            <select multiple {...register('from_country',{required:'enter country',
         })} >
                {cities.map((elm,i)=>{
                    return(<option key={i} value={elm}>{elm}</option>)
                })}

            </select>
            <select multiple {...register('to_country',{required:'enter country'})}  >
                {cities.map((elms,ise)=>{
                    return(<option key={ise} value={elms}>{elms}</option>)
                })}
            </select>
        
            <input type='time' {...register('start_time',{required:'enter time'})} />
            <input type="text" placeholder="ticket price.." {...register('ticket_price',{required:'enter price',
        pattern:{
            value:/^[0-9]+$/,
            message:'enter number'
        }
        })}/>
            <button>Submit</button>
       </TeForm>
        
    </div>)
})