import React, { useState } from 'react';
import './App.css';
import { type } from "os";
import { Trains } from './ShowTrains';
import { Passenger, Train } from './type';
import { Passengeres } from './ShowPass';
import { AddTrain } from './AddTrains';
import { AddPass } from './AddPassengers';
import { log } from 'console';

// createContext-i inchvor error ka vor xndrem kaseq inchica ekel? vonc haskaca styled-component-i heta kapvac bayc chgta xndir@

function App() {
const [journey,setJourney]=useState<Train[]>([
  {id:1,train_number:8,passengers_count:4,from_country:'Gyumri',to_country:'Erevan',start_time:15,ticket_price:100},
  {id:2,train_number:5,passengers_count:3,from_country:'Meghri',to_country:'Ijevan',start_time:17,ticket_price:150}

]);
const [pass,setPass]=useState<Passenger[]>([
  {id:1,name:'Aram',phone:3745656,trainId:5},
  {id:2,name:'Ani',phone:37454400,trainId:8},
  {id:3,name:'Anna',phone:37443230,trainId:8},
  {id:6,name:'Axel',phone:374662000,trainId:8},
  {id:7,name:'Alex',phone:3745778541,trainId:5},
  {id:8,name:'Ashot',phone:37477889930,trainId:5},


])
const cities=["Erevan",'Gyumri','Ijevan','Arcax','Meghri','Goris','Sissian','Vayoc dzor','Exegnadzor']
const [clone,setClone]=useState<Train[]>([...journey])

const addTr=(data:Train):void=>{

  if(data.to_country.includes(data.from_country[0])){
    alert('to country and from country must be different')
  }
  if(journey.find(el=>+el.train_number==data.train_number)){
    alert('train number must be different')
  }
  else{
    setJourney([...journey,{...data,id:Date.now()}])
  }
}
const addPas=(obj:Passenger):void=>{
  const sec=journey.findIndex(ele=>ele.train_number==obj.trainId)
  const dex=journey[sec].passengers_count
  // console.log(sec);
  console.log(dex);

  if(pass.filter(ele=>ele.trainId==obj.trainId).length>=dex){
    alert('stop')
  }
  else{
    setPass([...pass,{...obj,id:Date.now()}])
  }

}
const del=(id:number)=>{
  setJourney([...journey.filter(el=>el.id!==id)])
}
  return (
    <div className="App">
    <div className='sender'>
    <AddTrain  cities={cities} addTrainss={addTr}/>
    <AddPass journey={journey} addPas={addPas}/>
    </div>
    <div className='sender'>  
      <Trains del={del} journey={journey}/>
      <Passengeres pass={pass}/></div>

 
      </div>
  );
}

export default App;
