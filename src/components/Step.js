import React, { useState } from "react";

let cardRegex = /^\d{12}$/;
let dateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;

const Step = ({first,second,third,handleState}) => {
    const [isDateValid,setIsDateValid] = useState(false);
    const [isCardValid,setIsCardValid] = useState(false);
    const checkCard = (e) => {
        let value = e.target.value;
        console.log(cardRegex.test(value));
        if(cardRegex.test(value)){
            setIsCardValid(true);
        }else{
            setIsCardValid(false);
        }
    }

    const checkDate = (e) => {
        let value = e.target.value;
        if(dateRegex.test(value)){
            setIsDateValid(true);
        }else{
            setIsDateValid(false);
        }
    }

    return (
        <div id="container">
            {
                first && (
                    <div>
                        <h1>Customer Details</h1>
                        <label htmlFor="first_name">First Name:</label>
                        <input type="text" id="first_name" />
                        <label htmlFor="second_name">Second Name:</label>
                        <input type="text" id="second_name" />
                    </div>
                )
            }
            {
                second && (
                    <div>
                        <h1>Car Details</h1>
                        <label htmlFor="mode">Brand:</label>
                        <input type="text" id="mode" />
                        <label htmlFor="car_price">Model:</label>
                        <input type="text" id="car_price" />
                    </div>
                )
            }
            {
                third && (
                    <div>
                        <div>
                            <h1>Payment Details</h1>
                        <label htmlFor="card_info">Credit Card Number:</label>
                        <input type="text" id="card_info" onChange={checkCard}/>
                        <span style={{color:"red"}} className={isCardValid ? "hide" : "show"}>Credit card number<br></br>must be exactly 12<br></br>digit long</span>
                        </div>
                        <div>
                            <label htmlFor="expiry_date">Expiration Date:</label>
                        <input type="text" id="expiry_date" onChange={checkDate}/>
                        <span style={{color:"red"}} className={isDateValid ? "hide" : "show"}>Expiration Date must<br></br>be in the format<br></br>MM/YY</span>
                        </div>
                    </div>
                )
            }
            <div>
                {!first && <button onClick={()=>handleState(`${second ? "first" : "second"}`,"prev")}>Previous</button>}
                {!third && <button onClick={()=>handleState(`${first ? "first" : "second"}`,"next")}>Next</button>}
                {(!first && !second) && <button onClick={()=>handleState(`${second ? "first" : "second"}`,"prev")}>Submit</button>}
            </div>
        </div>
    )
}

export default Step;