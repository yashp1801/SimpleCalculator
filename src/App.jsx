import { useState } from "react";
import "./App.css";
const App = () => {
  const [valueOne, setValueOne] = useState("");
  const [valueTwo, setValueTwo] = useState("");
  const [method, setMethod] = useState(null);

  const numberButtons = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "."];
  const methodButtons = ["+", "-", "×", "÷"];

  const handleNumberClick = (num) => {
    if (num === ".") {
      if (method == null) {
        if (valueOne.includes(".")) return;
        setValueOne(valueOne + ".");
      } else {
        if (valueTwo.includes(".")) return;
        setValueTwo(valueTwo + ".");
      }
    }
    if (method == null) {
      setValueOne(valueOne + String(num));
    } else {
      setValueTwo(valueTwo + String(num));
    }
  };

  const handleMethodClick = (type) => {
    setMethod(type);
  };

  // Making Calculations
  const handleCalculation = () => {
    if (method == "×") {
      setValueOne(Number(valueOne) * Number(valueTwo));
      setValueTwo("");
      setMethod(null);
      console.log(typeof valueOne);
    } else if (method == "+") {
      setValueOne(Number(valueOne) + Number(valueTwo));
      setValueTwo("");
      setMethod(null);
    } else if (method == "-") {
      setValueOne(Number(valueOne) - Number(valueTwo));
      setValueTwo("");
      setMethod(null);
    } else {
      setValueOne(Number(valueOne) / Number(valueTwo));
      setValueTwo("");
      setMethod(null);
    }
  };

  const handleClearBtn = () => {
    setValueOne("");
    setValueTwo("");
    setMethod(null);
  };

  return (
    <>
      <div className="main">
        <div className="container">
          <div className="display">
            <h1>
              {valueOne === ""
                ? "0"
                : `${valueOne ?? ""} ${method ?? ""} ${valueTwo ?? ""}`}
            </h1>
          </div>
          <div className="wrapper">
            <div className="numBtn">
              {numberButtons.map((num, index) => {
                return (
                  <button onClick={() => handleNumberClick(num)} key={index}>
                    {num}
                  </button>
                );
              })}
            </div>
            <div className="methodBtn">
              {methodButtons.map((method, index) => {
                return (
                  <button onClick={() => handleMethodClick(method)} key={index}>
                    {method}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="btnwrapper">
            <button style={{ backgroundColor : "#DB4242" , color : "#fff" }} onClick={() => handleClearBtn()}>clear</button>
            <button onClick={() => handleCalculation()}>=</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
