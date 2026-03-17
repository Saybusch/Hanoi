import './App.css';
import { use, useEffect, useRef, useState } from 'react';
function App() {
  const [diskAmount, setDiskAmount] = useState(5);
  const [gameArray, setGameArray] = useState([[], [], []])
  const [moveCounter, setMoveCounter] = useState(0)
  const amount = useRef(0);
  const changeAmount = () => {
    let number = amount.current.value;
    if(number > 1){
      setDiskAmount(number)
    }
  }
  const AB = () => {
    let array = [...gameArray]
    if(array[0].hasOwnProperty(0)) {
      if(array[1].hasOwnProperty(0)) {
        if(array[0][0] < array[1][0]){
          let item = array[0].shift()
          array[1].unshift(item);
          setMoveCounter(moveCounter+1)
        }
      }
      else{
        let item = array[0].shift()
          array[1].unshift(item);
          setMoveCounter(moveCounter+1)
      }
    } 
    setGameArray(array)
  }
  const AC = () => {
    let array = [...gameArray]
    if(array[0].hasOwnProperty(0)) {
      if(array[2].hasOwnProperty(0)) {
        if(array[0][0] < array[2][0]){
          let item = array[0].shift()
          array[2].unshift(item);
          setMoveCounter(moveCounter+1)
        }
      }
      else{
        let item = array[0].shift()
          array[2].unshift(item);
          setMoveCounter(moveCounter+1)
      }
    } 
    setGameArray(array)
  }
  const BA = () => {
    let array = [...gameArray]
    if(array[1].hasOwnProperty(0)) {
      if(array[0].hasOwnProperty(0)) {
        if(array[1][0] < array[0][0]){
          let item = array[1].shift()
          array[0].unshift(item);
          setMoveCounter(moveCounter+1)
        }
      }
      else{
        let item = array[1].shift()
        array[0].unshift(item);
        setMoveCounter(moveCounter+1)
      }
    } 
    setGameArray(array)
  }
  const BC = () => {
    let array = [...gameArray]
    if(array[1].hasOwnProperty(0)) {
      if(array[2].hasOwnProperty(0)) {
        if(array[1][0] < array[2][0]){
          let item = array[1].shift()
          array[2].unshift(item);
          setMoveCounter(moveCounter+1)
        }
      }
      else{
        let item = array[1].shift()
          array[2].unshift(item);
          setMoveCounter(moveCounter+1)
      }
    } 
    setGameArray(array)
  }
  const CA = () => {
    let array = [...gameArray]
    if(array[2].hasOwnProperty(0)) {
      if(array[0].hasOwnProperty(0)) {
        if(array[2][0] < array[0][0]){
          let item = array[2].shift()
          array[0].unshift(item);
          setMoveCounter(moveCounter+1)
        }
      }
      else{
        let item = array[2].shift()
          array[0].unshift(item);
          setMoveCounter(moveCounter+1)
      }
    } 
    setGameArray(array)
  }  
  const CB = () => {
    let array = [...gameArray]
    if(array[2].hasOwnProperty(0)) {
      if(array[1].hasOwnProperty(0)) {
        if(array[2][0] < array[1][0]){
          let item = array[2].shift()
          array[1].unshift(item);
          setMoveCounter(moveCounter+1)
        }
      }
      else{
        let item = array[2].shift()
          array[1].unshift(item);
          setMoveCounter(moveCounter+1)
      }
    } 
    setGameArray(array)
  }
  const move = () => {
    console.log("move")
  }
  useEffect(() => {
    console.log("Re-render disk")
    let array = [[], [], []]
    for(let i = 1; i <= diskAmount; i++){
      array[0].push(i)
    }
    setGameArray(array);
    console.log(gameArray)
  }, [diskAmount])
  useEffect(() => {}, [gameArray, moveCounter])
  return (
    <div className="App">
      <h1>Wieża Hanoi</h1>
      <p>{moveCounter}</p>
      <div className='towers'>
      {gameArray.map((tower, index) => (
        <div className='tower' key={index} onClick={() => move()}>
          {tower.map((block, index2) => (
            <div className='block' key={index2} style={{ width: block * 30 }}>{block}</div>
          ))}
        </div>
      ))}
      </div>
      <button onClick={() => AB()}>A -&gt; B</button>
      <button onClick={() => AC()}>A -&gt; C</button>
      <button onClick={() => BA()}>B -&gt; A</button>
      <button onClick={() => BC()}>B -&gt; C</button>
      <button onClick={() => CA()}>C -&gt; A</button>
      <button onClick={() => CB()}>C -&gt; B</button>
      <input type='number' ref={amount} onChange={() => changeAmount()}></input>
    </div>
  );
}

export default App;
