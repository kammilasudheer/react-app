import React, { useState } from 'react';
const TableData = () => {
    const[toggle,setToggle]=useState("AddRow");
    const[table,setTable]=useState([]);
    const btn=(()=>{
            if(toggle==="AddRow"){
        setToggle("DeleteRows");
        setTable(["id","name","age"]);
    }
    else{
        setTable([]);
        setToggle("AddRow");
        
    }
    });
  return (
    <div>
    <button onClick={btn} style={{ width:"150px",height:"50px",position:"absolute",top:"30%",left:"40%"}}>{toggle}</button>
     <table border="2px">
        <thead>
            <tr>
                {
                    table.map((col,index)=>(
                    <th key={index}>{col}</th>
                    ))
                }
            </tr>
        </thead>
     </table>
    </div>
  )
}

export default TableData;