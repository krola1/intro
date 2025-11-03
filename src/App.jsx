import "./App.css";

import Greeting from "./components/Greeting.jsx";

function App() {
  const names = ["Lars", "Robin", "Maksym", "Therese"];

  return (
    <>
      <Greeting navn="Lars" age={35} listOFNames={names} />
    </>
  );
}

export default App;
