// // import ArrayObject from './components/ArrayObject';
// // import ArrayObjectTwo from './components/ArrayObjectTwo';
// import Counter from './components/Counter';
// const App = () => {
  
//   let data=[{id:1,name:"sudheer",age:21,gender:"male",mobile:8394864963,adhar:8126876487},
//         {id:2,name:"jeevan",age:22,gender:"male",mobile:525252523,adhar:76328746587},
//         {id:3,name:"varma",age:24,gender:"male",mobile:523525355,adhar:6876325876},
//         {id:4,name:"surya",age:22,gender:"male",mobile:33225235,adhar:7868537682756},
//         {id:5,name:"nithin",age:28,gender:"male",mobile:235234963,adhar:87634786752663}];
//   return (
//    <>
//     {/* <ArrayObject/> */}
//   {/* <ArrayObjectTwo obj={data} /> */}
//   <Counter/>
//   </>
//   );
// }

// export default App;

// import React,{ useState} from 'react';
// import Counter from './components/Counter';
// const App = () => {
//   const [count,setCount]=useState(0);
//   return (
//     <>
//     <Counter count={count} setCount={setCount}/>
//     </>
//   );
// }

// export default App;

// import React from 'react'
// import Weather from './components/Weather'

// const App = () => {
//   return (
//     <div>
//       <Weather/>
//     </div>
//   )
// }

// export default App

import ContactCard from "./components/ContactCard";
import Greeting from "./components/Greeting";
import Stopwatchs from "./components/Stopwatchs";

function App() {
  const contacts = [
    {
      name: "Alice Johnson",
      email: "alice.johnson@example.com",
      phone: "555-1234",
      address: "123 Maple Street, Springfield"
    },
    {
      name: "Bob Smith",
      email: "bob.smith@example.com",
      phone: "555-5678",
      address: "456 Oak Avenue, Metropolis"
    },
    {
      name: "Charlie Brown",
      email: "charlie.brown@example.com",
      phone: "555-8765",
      address: "789 Pine Road, Gotham"
    }
  ];

  return (
<div style={{ display: "flex", flexWrap: "wrap" }}>
      {/* {contacts.map((contact, index) => (
        <ContactCard
          key={index}
          name={contact.name}
          email={contact.email}
          phone={contact.phone}
          address={contact.address}
        />
      ))} */}
      <Stopwatchs/>
      {/* <Greeting/> */}
    </div>    
  );
}

export default App;