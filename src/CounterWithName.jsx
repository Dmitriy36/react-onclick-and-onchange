import { useState } from "react";

export function CounterWithName() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  return (
    <>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br></br>
      <br></br>
      <button onClick={() => setAge((currentAge) => currentAge - 1)}>-</button>

      <span>{age}</span>

      <button onClick={() => setAge((currentAge) => currentAge + 1)}>+</button>
      <br></br>
      <br></br>
      <p>{`Hi, my name is ${name} and I am ${age} years old.`}</p>
    </>
  );
}
