import React, { useState } from 'react';
const StopWatch = () => {
    const [watch,setWatch]=useState(0);
        const [intervalId,setintervalId]=useState(null);

    const btn1=()=>{
        if(intervalId !== null) return;
        const id=setInterval(()=>{
        setWatch(prev=>prev+1);
        },1000);
        setintervalId(id);
    };
    const btn2=()=>{
       clearInterval(intervalId);
        setintervalId(null);
    };
    const btn3=()=>{
        clearInterval(intervalId);
        setintervalId(null);
        setWatch(0);
    };
  return (
    <div>
     <p style={{fontSize:"50px",textAlign:"center"}}>{watch}</p>
     <button onClick={btn1}>start</button>
     <button onClick={btn2}>stop</button>
     <button onClick={btn3}>reset</button>
    </div>
  )
};
export default StopWatch;