import React from 'react';

const FilterProducts = () => {
      const products = [
        { id: 1, title: "iphone", price: 20000, category: "mobile" },
        { id: 2, title: "iphone11", price: 30000,  category: "laptop" },
         { id: 5, title: "iphone11", price: 30000,  category: "laptop" },
        { id: 3, title: "iphone12", price: 40000,  category: "headphpone" },
        { id: 4, title: "iphone13", price: 5000,  category: "watch" },
    ];
    const filteredData = products.filter((data) => data.category == "laptop");
    console.log(filteredData);
  return (
    <div>
     {filteredData.map((data)=><div key={data.id}>
        <h1>{data.title}</h1>
        <p>{data.price}</p>
     </div>)}
    </div>
  );
}

export default FilterProducts;
