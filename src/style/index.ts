import styled from 'styled-components'

export const TeForm:any=styled.form`
display:grid;
justify-content:center;
select{
    width:92%;
    padding:10px;
    border:1px dashed black;
    color:gray;
    &:hover{
        background-color:skyblue
    }
},
input{
    width:80%;
    padding:10px 10px;
    border:1px dashed black;
    border-radius:5px;
  &:hover{
    background-color:skyblue
  } 
  &::placeholder{
    font-family:cursive
    color:gray
  } 
},

button{
    width:80%;
    padding:5px;
    border:3px groove green;
    background-color:purple;
    color:white;
    font-family:gabriola;
    font-size:20px;
    border-radius:5px
}
`;

export const MyDiv:any=styled.div`
border:1px solid black;
border-radius: 5px;
display:flex;
flex-direction:column;
`
export const MyTable:any=styled.table`
border:1px solid black;
border-collapse: collapse;
background-color:${props=>props.theme.main};
text-align:center;
tr{
    border:1px solid black
}
th{
    border:1px solid black;
    font-family:gabriola;
    font-size:20px;
}
td{
    border:1px solid black;
}
button{
    background-color: #800500;
    color:white;
    font-family:cursive;
    max-width:80px;
    border:2px groove black;
}   
`
export const theme={
    main:''
}