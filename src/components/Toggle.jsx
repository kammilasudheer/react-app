import React, {useState}from 'react';
const Toggle = () => {
    const[text ,setText]=useState(" ");
    const [btn,setBtn]=useState("show text");
    const mess=(()=>{
        if(btn==="show text"){
            setText("text is diplayed");
            setBtn("hide text");
        }
        else{
            setText(" ");
            setBtn("show text");
        }
    })
  return (
    <div>
        <p>{text}</p>
        <button onClick={mess}>{btn}</button>
    </div>
  )
};

export default Toggle;