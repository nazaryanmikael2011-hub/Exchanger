import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [firstCurrency, setFirstCurrency] = useState("USD");
  const [secondCurrency, setSecondCurrency] = useState("UZS");
  const [rates, setRates] = useState({});
  const [amount, setAmount] = useState(1);

  const API_URL = `https://api.exchangerate-api.com/v4/latest/USD`;

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        setRates(res.data.rates);
      })
      .catch((err) => console.error("Ошибка загрузки курсов:", err));
  }, []);

  function evaluate() {
    if (!rates[firstCurrency] || !rates[secondCurrency]) return 0;
    const result = (amount / rates[firstCurrency]) * rates[secondCurrency];
    return result.toFixed(2);
  }
  const currencyOptions = Object.keys(rates);

  return (
    <>
    <div className="container">
        <h1>Курсы валют</h1>
      <br />
      <div>
        <label htmlFor="amount">Сумма: </label>
        <input
          id="amount"
          type="number"
          value={amount}
          min={0}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
      </div>
      <br />
      <div>

       <div className="selectors">
           <label htmlFor="first">Первая валюта: </label>
        <select
          id="first"
          name="first"
          value={firstCurrency}
          onChange={(e) => setFirstCurrency(e.target.value)}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>

        <label htmlFor="second" style={{ marginLeft: "15px" }}>
          Вторая валюта:{" "}
        </label>
        <select
          id="second"
          name="second"
          value={secondCurrency}
          onChange={(e) => setSecondCurrency(e.target.value)}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
        </div> 
       
      </div>
      <br />
      <h2>
        Результат: {evaluate()} {secondCurrency}
      </h2>
    </div>
      
    </>
  );
}

export default App;