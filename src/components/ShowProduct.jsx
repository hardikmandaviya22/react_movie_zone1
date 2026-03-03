import React from 'react';

const ShowProduct = () => {
    let products = [
        { id: 1, title: "iphone", price: 20000 },
        { id: 2, title: "iphone11", price: 30000 },
        { id: 3, title: "iphone12", price: 40000 },
        { id: 4, title: "iphone13", price: 5000 },
    ];

  return (
    <div>
      {products.map((data) => (
        <div key={data.id}>
            <h1>{data.title}</h1>
            <h2>Price: {data.price}</h2>
        </div>
      ))}
    </div>
  );
};

export default ShowProduct;