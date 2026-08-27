import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Hello, Learning react</h1>
    <p>learning basics</p>
    <Component/>
    </>
  )
}


function Component1(){
  return(
    <>
    <h1>Day 2 -learning react</h1>
    <p>Slow and steady progress</p>
    </>
  )
}

function Component2(){
  return(
    <>
    <h1>I am Srishti</h1>
    </>
  )
}

 function Component(){
  return(
    <>
    <Component1></Component1>  
    <Component2/>
      </>
  )
}



export default App
