

import styled from 'styled-components';
import NumberSelector from './NumberSelector';
import TotalScore from './TotalScore';
import RoleDice from './RoleDice';
import { useState } from 'react';



 const GamePlay = () =>{
  const [score , setscore] = useState(0)
  const [selectednumber, setselectednumber]= useState();
  const [currentDice , setcurrentDice] = useState(1)
  const [error, seterror] = useState("");
  
  

  const generateRandomnumber = (min, max) => {
    return Math.floor(Math.random() * (max - min ) + min);
};
const roleDice = () => {
  if (!selectednumber) 
  {
    seterror("You have not selected any number");
    return;
  }
  
  
    const randomnumber = generateRandomnumber(1, 7);
    setcurrentDice((prev) => randomnumber);

   

    if(selectednumber === randomnumber)  {
      setscore((prev) => prev + randomnumber);
    }
    else{
      setscore((prev) => prev -2);
    }
    setselectednumber(undefined);
}

  return ( 
     
   <MainContainer>
    <div  className='top-section'>
      <TotalScore score={score} />
      <NumberSelector 
      error = {error}
      seterror={seterror}
      selectednumber={selectednumber}
      setselectednumber={setselectednumber}
      />
      </div>
      <RoleDice
       currentDice={currentDice}
       roleDice={roleDice}
       />
      </MainContainer>
  )
}

export default GamePlay;
const MainContainer = styled.div`
padding-top: 70px;
.top-section{
display: flex;
justify-content: space-around;
align-items: end;
}
`;
 