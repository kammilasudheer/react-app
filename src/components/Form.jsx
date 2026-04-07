import {useState} from 'react';
import"../styles/Form.css";
    const Form=({data,setData})=>{
       const [formData,setFormdata]=useState({
        firstName:"",lastName:"",age:""
       });
       const handleChange=(e)=>{
        setFormdata({
        ...formData,[e.target.name]:e.target.value
        });
       };
        const handleSubmit=(e)=>{
        e.preventDefault();
        setData([...data,formData]);
      setFormdata({
        firstName:"",lastName:"",age:""
       })};
  return (
    <>
    <form onSubmit={handleSubmit}>
    <label htmlFor="name">Enter your firstName</label>
    <input type="text" name="firstName"placeholder="enter FirstName" value={formData.firstName} onChange={handleChange}/>
    <br/>
     <label htmlFor="LastName">Enter your firstName</label>
     <input type="text" name="lastName"placeholder="enter LastName" value={formData.lastName} onChange={handleChange}/>
     <br/>
     <label htmlFor="age">Enter your age</label>
     <input type="number"  name="age"placeholder="enter  your age" id="age" value={formData.age} onChange={handleChange} />
     <br/>
     <button >submit</button>
     </form>
     <div className='tables'>
     <table border="2px">
        <thead>
            <tr>
            <th>FirstName</th>
            <th>LastName</th>
            <th>Age</th>
            </tr>
            </thead>
            <tbody>
                {data.map((item)=>(
                <tr>
                    <td>{item.firstName}</td>
                    <td>{item.lastName}</td>
                    <td>{item.age}</td>
                </tr>
                ))}
            </tbody>
     </table>
     </div>
     </>
  )
}
export default Form;