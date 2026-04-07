import React, { useEffect, useState } from 'react';

const ScreenSixe = () => {
    const[width,setWidth]=useState(window.innerWidth);
    const handle=()=>{
        setWidth(window.innerWidth);
        console.log(window.innerWidth);
    };
    useEffect(()=>{
     window.addEventListener("resize",handle);
    },[]);
  return (
    <div>
        <h1>{width}</h1>
    </div>
  )
}

export default ScreenSixe;