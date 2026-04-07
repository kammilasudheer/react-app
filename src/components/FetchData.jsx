import React, { useEffect, useState } from 'react';

const FetchData = () => {
    const[data,getData]=useState([]);
    useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(json => getData(json));
    },[]);
  return (
    <div>
      <table border="2px">
        <thead>
            <tr>
                <th>id</th>
                 <th>name</th>
                <th>username</th>
               
            </tr>
        </thead>
        <tbody>
            {
                data.map((item)=>(
                   <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.username}</td>
                    </tr> 
                ))
            }
        </tbody>
      </table>
    </div>
  )
}
export default FetchData;