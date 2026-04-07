import React,{useEffect, useState} from 'react';
const Button = () => {
    const [count,setCount]=useState(0); 
    useEffect(()=>{
      alert("good morning");
    },[]);

  return (
    <div>
        <p>{count}</p>
       <button onClick={()=>setCount(count+1)}>+</button>
       <button onClick={()=>setCount(count-1)}>-</button>
    </div>
  )
}

export default Button;