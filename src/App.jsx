import { useState } from "react";

import "./App.css";
const service = [
  { number: 0, text: "Dissatisfied (0%)", id: 0 },
  { number: 5, text: "It was okay (5%)", id: 1 },
  { number: 10, text: "It was good(10%)", id: 2 },
  { number: 20, text: "Absolutely amazing! (20%)", id: 3 },
];
function App() {
  const [bill, setBill] = useState(0);
  const [myTip, setMyTip] = useState("");
  const [friendTip, setFriendTip] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);
  function reset() {
    setBill(0);
    setMyTip(0);
    setFriendTip(0);
    setIsDisabled(true);
  }
  return (
    <div>
      <InitialCost
        bill={bill}
        setBill={setBill}
        isDisabled={isDisabled}
        setIsDisabled={setIsDisabled}
      >
        How much was the bill?
      </InitialCost>
      <Service
        tip={myTip}
        setTip={setMyTip}
        isDisabled={isDisabled}
        setIsDisabled={setIsDisabled}
      >
        How did you like the service?
      </Service>
      <Service
        tip={friendTip}
        setTip={setFriendTip}
        isDisabled={isDisabled}
        setIsDisabled={setIsDisabled}
      >
        How did your friend like the service?
      </Service>
      <Payment bill={bill} myTip={myTip} friendTip={friendTip} />
      <button disabled={isDisabled} onClick={reset}>
        Reset
      </button>
    </div>
  );
}
function Payment({ bill, myTip, friendTip }) {
  const tip = (bill * (myTip + friendTip)) / 100 / 2;
  const total = bill + tip;
  return (
    <p>
      <strong>
        You pay ${total} (${bill} + ${tip} tip)
      </strong>
    </p>
  );
}
function InitialCost({ bill, setBill, isDisabled, setIsDisabled, children }) {
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(e.target.value);
    setBill(Number(e.target.value));
    isDisabled && setIsDisabled(!isDisabled);
  };
  return (
    <p>
      {children}{" "}
      <input type="text" value={bill} onChange={submitHandler}></input>
    </p>
  );
}
function Service({ tip, setTip, isDisabled, setIsDisabled, children }) {
  const changeHandler = (e) => {
    e.preventDefault();
    setTip(Number(e.target.value));
    console.log(e.target.value);
    isDisabled && setIsDisabled(!isDisabled);
  };
  return (
    <div>
      {children}
      <select value={tip} onChange={changeHandler}>
        {service.map((service) => (
          <option value={service.number} key={service.id}>
            {service.text}
          </option>
        ))}
      </select>
    </div>
  );
}
export default App;
