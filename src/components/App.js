
import React, { useState } from "react";
import './../styles/App.css';
import Step from "./Step";

const App = () => {
  const [first,setFirst] = useState(true);
  const [second,setSecond] = useState(false);
  const [third,setThird] = useState(false);

  const handleState = (state,nav) => {
    if(state === "first" && nav === "next"){
      setFirst(false);
      setSecond(true);
    }else if(state === "second" && nav === "next"){
      setSecond(false);
      setThird(true);
    }else if(state === "first" && nav === "prev"){
      setSecond(false);
      setFirst(true);
    }else if(state === "second" && nav === "prev"){
      setThird(false);
      setSecond(true);
    }
  }
  return (
    <div id="main">
        <Step first={first} second={second} third={third} handleState={handleState}/>
    </div>
  )
}

export default App
