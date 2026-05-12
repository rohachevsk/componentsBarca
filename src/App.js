import { useMemo } from "react";
import './App.css';
import SecondComponent from "./components/secondComponents";
import FirstComponent from "./components/firstComponents";

const styleSets = ["classic", "night", "light"];

function getRandomStyleSet() {
  return styleSets[Math.floor(Math.random() * styleSets.length)];
}

function App() {
  const styleSet = useMemo(() => getRandomStyleSet(), []);

  return (
   <div className={`app app--${styleSet}`}>
    <FirstComponent />
    <SecondComponent />
   </div>
  );
}

export default App;
