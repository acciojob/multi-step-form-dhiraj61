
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
      setThird(false);
    }else if(state === "second" && nav === "next"){
      setFirst(false);
      setSecond(false);
      setThird(true);
    }else if(state === "second" && nav === "prev"){
      setFirst(true);
      setSecond(false);
      setThird(false);
    }else if(state === "third" && nav === "prev"){
      setFirst(false);
      setSecond(true);
      setThird(false);
    }
  }
  return (
    <div id="main">
        <Step first={first} second={second} third={third} handleState={handleState}/>
    </div>
  )
}

export default App
