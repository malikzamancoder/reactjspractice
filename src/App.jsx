//react sy useState import ho rha ha 
//purpose= data store krny k lye

import { useState } from "react";

//react component bn rha ha react UI components sy bnti ha 

function App(){
  //name store krny ki state bni
const [name, setName]=useState("");

//Marks store krny k lye 
const [marks,setMarks]=useState("");

//Result pass ha ya fail ha store krny k lye useState
const [result , setResult]=useState("")
//new function bnana ha result dikhany k lye 
function checkResult(e){
//form submit hony pr page refresh hota ha lakin ye cheez page refresh hony sy rokti ha 
e.preventDefault();

//conditional statement
if(marks>=50)
  setResult("Pass")
else
  setResult("Fail")
return(
//input leny k lye jo user set mtlb likhy ga 
<div>
  <form onSubmit={checkResult}>
    <input type="text" onChange={(e)=>setName(e.target.value)}/>
    <input type="number"
    placeholder="enter marks"
    onChange={(e)=>setMarks(Number(e.target.value))}
    />
    <button type="submit">check result</button>

  </form>
      <h2>Name: {name}</h2>
      <h2>Marks: {marks}</h2>
      <h2>Result:{result}</h2>
      </div>

)
}
}
export default App;