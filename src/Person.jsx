import React from 'react';


const Person = () => {

    const person = {
    name :'hardik',
    age :12,
    gmail : 'hardik@gamil.com',
    pincode : 395004
    
    }
    const product = {
      title:"ios",
      model:'iphone-17',
      price:90000
    }

  return (
    <>
       <div>
      <h1>name = {person.name}</h1>
       <h1>age = {person.age}</h1>
        <h1>gamil = {person.gmail}</h1>
         <h1>pincode = {person.pincode}</h1>
    </div>

    <div>
      <h3>title = {product.title}</h3>
      <h3>model = {product.model}</h3>
      <h3>price = {product.price}</h3>
    </div>
    </>
  );
}

export default Person;
