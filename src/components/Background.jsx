import React,{useState,useEffect} from 'react';
const Background = () => {
    const[ color,setColor]=useState("#ffffff");
     const handleChange=((e) =>{
      setColor(e.target.value);
     });
     useEffect(()=>{
      document.body.style.backgroundColor=color;
     },[color]);
  return (
    <div>
        <label htmlFor="color">color</label>
        <input type="color" value={color} onChange={handleChange}/>
    </div>
  )
}

export default Background;