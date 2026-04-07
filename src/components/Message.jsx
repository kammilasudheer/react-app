import React, { useState } from 'react'

const Message = () => {
    const[ message,setMessage]=useState("");
    const mess=()=>{
        setMessage("hello welcome login success");
            setTimeout(()=>{
        setMessage(" ");
      },4000);
    }
  
  return (
    <div>
        <p>{message}</p>
        <button onClick={mess}>login</button>
    </div>

  )
}

export default Message;