import React from 'react';
import Person2 from './components/Person2';
import Person3 from './components/Person3';
import Laptop from './components/Laptop';
import ShowProduct from "./components/ShowProduct";
import FilterProducts from './components/FilterProducts';

const home = () => {
  return (
    <div>
         <div>
      {/* <Person2 name="Hardik" age="20" salary={20000}/>
      <Person2 name="Mandaviya" age="10" salary={30000}/>
      <Person2 name="Harry" age="20" salary={2300}/> */}
    </div>

    <div>
    {/* <Person3 name="Hardik" Age={25} pancard={true} price={100} /> */}
    </div>

        
           <div>
    {/* <Laptop brandName = "hp" model="probook" price={10000}/>
    <Laptop brandName = "ms" model="Ms Surface3" price={150000}/>
    <Laptop brandName = "MAc" model="MAckBOok" price={140000}/> */}
     </div>
        <div>
          {/* <ShowProduct /> */}
        </div>
        <div>
          {/* <FilterProducts /> */}
        </div>
    </div>
  );
}

export default home;
