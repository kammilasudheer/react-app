function ArrayObjectTwo({obj}){   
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
export default ArrayObjectTwo;