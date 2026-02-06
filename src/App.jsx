import { useState } from "react";
import "./App.css";
import valentineImg from "./assets/pp.png";


function App() {
  const [yesClicked, setYesClicked] = useState(false);
  const [position, setPosition] = useState({ top: "50%", left: "60%" });

  const moveNoButton = () => {
    const randomTop = Math.floor(Math.random() * 80) + "%";
    const randomLeft = Math.floor(Math.random() * 80) + "%";

    setPosition({
      top: randomTop,
      left: randomLeft,
    });
  };

  return (
    <div className="container">
      {!yesClicked ? (
        <>
          <h1>Will you be my Valentine? 💖</h1>
          <img
  src={valentineImg}
  alt="Valentine illustration"
  className="valentine-img"
/>

          <div className="buttons">
            <button className="yes" onClick={() => setYesClicked(true)}>
              Yes 💕
            </button>

            <button
              className="no"
              style={{ top: position.top, left: position.left }}
              onMouseEnter={moveNoButton}
            >
              No 💔
            </button>
          </div>
        </>
      ) : (
        <h1 className="success">Yay! 💘 I knew it 😍 LAADLE</h1>
      )}
    </div>
  );
}

export default App;
