import React from 'react';

const Person3 = ({name,age,pancard,price}) => {
  return (
    <div>
      <h1>name={name}</h1>
     <h3>
        {age > 18 ? "You can drive" : "You can not drive"}
    </h3>
    <h1>
         {pancard ? "open account in bank" : ""}
    </h1>
    <h2>
        {pancard && <p>'you can open account'</p>}
    </h2>
    <div>
        {(price==100) && 'purchase in iphone'}
    </div>
    </div>
  );
}

export default Person3;
