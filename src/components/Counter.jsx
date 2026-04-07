import React from 'react';
import "../styles/Counter.css";
const Counter = ({count , setCount}) => {
    
  return (
    <div className="parent">
     <p>{count}</p>
     <button onClick={()=>setCount(count+1)} className="btn1">CountIncrease</button>
     <button onClick={()=>setCount(count-1)} className="btn2">CounterDecrease</button>
     <button onClick={()=>setCount(count*0)} className="btn3">Reset</button>
    </div>
  )
}

export default Counter;