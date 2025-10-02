
import styled from "styled-components"

 const NumberSelector = ( {seterror,error,selectednumber , setselectednumber}) => {
    
    const arrNumber = [1, 2, 3, 4, 5, 6];

    // removesomething

    const numberselectorhandler = (value) =>{
      setselectednumber(value);
      seterror("")

    }
  return (

    <SumberSelector>
      <p className="error">{error}</p>
    <div className="flex" >
         { arrNumber.map((value, i) => (
            <Selector
            isSelcted={value === selectednumber}
            key={i}  onClick={ ()=> numberselectorhandler(value)}>
                {value}
            
           </Selector>
        ))}      
</div>
<p>SelectNumber</p>
</SumberSelector>
   
  );
};

export default NumberSelector;

const SumberSelector = styled.div`
display: flex;
flex-direction: column;
align-items: end;
    .flex{
        display: flex;
        gap: 24px;
        
    }
    p{
        font-size: 24px;
        font-weight: 700;
        
    }
    .error{
      color: red;
    }
`;

const Selector =styled.div`
height: 72px;
width: 72px;
border: 1px solid black;
display: grid;
place-items: center;
font-weight: 700;
font-size: 24px;
background-color: ${(props) => (props.isSelcted ? "black": "white")};
color: ${(props) => (!props.isSelcted ? "black": "white")};

    
`