/** @format */

import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section className="min-h-screen bg-[#050910] text-white">
        <header className="p-10 border border-green-300 rounded-2xl text-center">
          <h1>Hello world</h1>
        </header>
        <h1 className="text-5xl">{count}</h1>
        {count > 0 ? (
          <p> current count: {count}</p>
        ) : (
          "Click the button to count"
        )}
        <button
          className="mx-3 btn btn-primary p-2 rounded-3xl bg-blue-800 text-white"
          onClick={() => setCount(count + 1)}
        >
          press here
        </button>
        <button
          className="mx-5 btn btn-primary bg-blue-800 text-white"
          onClick={() => setCount(0)}
        >
          reset
        </button>
      </section>
    </>
  );
}

export default App;
