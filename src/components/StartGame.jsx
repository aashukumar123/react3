
import styled from "styled-components";

export const StartGame = ( {toggle}) => {
  return (
    <Container>
        <div>
            <img src="/images/dice.png" alt="hii" />
            </div>
    
    <div className='content'>
    <h1>Dice Game </h1>
    <Button onClick={toggle}>
        PLAY NOW
    </Button>
    </div>
    </Container>
  );
};
export default StartGame;
const Container = styled.div`
max-width: 1180px;
height:100vh;
display:flex;
margin:0 auto;
align-items: center;

.content{
h1{
font-size: 96px;
white-space: nowrap;
}

}

`;
const Button= styled.button`
color:#fff;
padding:10px 18px;
gap:10px;
width:220px;
border:none;
background-color: rgb(0, 2, 128);
font-size: 16px;
min-width:220px;
border-radius:5px;
cursor: pointer;
`;
