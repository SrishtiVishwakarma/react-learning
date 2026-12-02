import { useState } from "react"
import Input from "./input"

function Output(){

  return(
    <>
    <div className="card">
      <p id="task">Grocery Shopping</p>
      <button id="delete">Delete</button>
    </div>
 <div className="card">
      <p id="task">Buy stationery</p>
      <button id="delete">Delete</button>
    </div>

    </>
  )
}

export default Output