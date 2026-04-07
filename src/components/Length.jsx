import React, { useState } from 'react';

const Length = () => {
    const[text,setText]=useState(" ");
    const [length,setLength]=useState(0);
   const handleChange=(e)=>{
     setText(e.target.value);
   };
   const handleSubmit=()=>{
     setLength(text.length);
   };
  return (
    <div>
    <p>{length}</p>
    <input type="text"  value={text} onChange={handleChange} placeholder='enter name'/>
    <button onClick={handleSubmit}>submit</button>
    </div>
  )
}

export default Length;