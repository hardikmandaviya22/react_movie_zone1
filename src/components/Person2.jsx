import React from 'react';
import './Laptop.css'

const Person2 = ({ name, age, salary }) => {

  // const obj = {
  //   backgroundColor: 'red ',
  //   padding: "10px",
  //   margin: "20px",
  //   borderRadius: "10px",
  //   border: "2px solid white"

  // }

  return (
    <div
    className="div">
      <h1> name = {name} </h1>
      <h2> age  = {age} </h2>
      <h1> salary = {salary} </h1>
    
    </div>
  );
}

export default Person2;
