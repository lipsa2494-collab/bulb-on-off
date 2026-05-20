import logo from './logo.svg';
import './App.css';
import off from './bulboff.jpg'
import on from './bulbon.jpg'
import {useState} from 'react';

function App() {
 const [isCheck,setCheck]= useState(false)
 function abc1(){
  setCheck(!isCheck)
 }
 var sty1={
  textAlign:"center"
 }
 var styImg={
  width:"300px",
  height:"500px"
 }
 return (
  <div className='App'style={sty1}>
    <img src={isCheck?on:off} alt="" style={styImg}/>
    <br/>
    <button onClick={()=>abc1()}>{isCheck?"Off Me":"On Me"}</button>
  </div>
 );
}

export default App;
