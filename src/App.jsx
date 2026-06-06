<div
  style={{
    position: "fixed",
    top: "20%",
    left: "50%",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "rgba(0,255,255,0.1)",
    filter: "blur(150px)",
    transform: "translateX(-50%)",
    zIndex: -1,
  }}
/>
import HeroScene from "./components/HeroScene";
import Innovation from "./components/Innovation";
import FutureCity from "./components/FutureCity";
import Portal from "./components/Portal";
import Finale from "./components/Finale";

function App() {
  return (
    <>
      <HeroScene />
      <Innovation />
      <FutureCity />
      <Portal />
      <Finale />
    </>
  );
}

export default App;