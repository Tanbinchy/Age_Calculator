import { useState } from "react";
import "./App.css";

function App() {
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState();
  const [msg, setMsg] = useState("ENTER_YOUR_BIRTH_DATE");
  const [isError, setIsError] = useState(false);

  const handleAge = () => {
    // Can Avoid This Part Start...This Part Is For Handle A Small Error Of NAN...
    if (birthDate === "") {
      setIsError(true);
      setMsg(`INVALID_BIRTH_DATE`);
      return;
    }
    // Can Avoid This Part End...This Part Is For Handle A Small Error Of NAN...

    const today = new Date();
    const happyBirthDay = new Date(birthDate);
    let year = today.getFullYear() - happyBirthDay.getFullYear();

    // Can Avoid This Part Start...This Part Is For Accurate Age...
    let monthDiff = today.getMonth() - happyBirthDay.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < happyBirthDay.getDate())
    ) {
      year--;
    }
    // Can Avoid This Part End...This Part Is For Accurate Age...

    setAge(year);
    setMsg(`YOUR CURRENT AGE IS`);
    setIsError(false);
  };

  return (
    <>
      <div className="container">
        <h1>AGE CALCULATOR</h1>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => {
            setBirthDate(e.target.value);
          }}
          required
        />
        <button onClick={handleAge}>CALCULATE</button>
        <button
          onClick={() => {
            window.location.reload();
          }}
        >
          RESET
        </button>
        <div className={isError ? "not_accepted" : "accepted"}>
          <p>
            {msg} <br /> <span>{age}</span>
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
