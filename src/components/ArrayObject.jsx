function ArrayObject(){
     let obj=[{id:1,name:"sudheer",age:21,gender:"male",mobile:8394864963,adhar:8126876487},
        {id:2,name:"jeevan",age:22,gender:"male",mobile:525252523,adhar:76328746587},
        {id:3,name:"varma",age:24,gender:"male",mobile:523525355,adhar:6876325876},
        {id:4,name:"surya",age:22,gender:"male",mobile:33225235,adhar:7868537682756},
        {id:5,name:"nithin",age:28,gender:"male",mobile:235234963,adhar:87634786752663}];
    return(
        <>
        <table border="2px">
         <thead>
            <tr>
                <th>id</th>
                <th>name</th>
                <th>age</th>
                <th>gender</th>
                <th>mobile</th>
                <th>adhar</th>
            </tr>
         </thead>
         <tbody>
            {obj.map((item)=>(
                <tr>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.gender}</td>
                <td>{item.mobile}</td>
                <td>{item.adhar}</td>
                </tr>
            )
            )}
         </tbody>
        </table>
        </>
    );
}
export default ArrayObject;