import { useState } from "react";
import pixelImg from "./assets/pixel.png";

function ColorPicker() {
  const [color, setColor] = useState("#FFFFFF");

  function handleChangeColor(e) {
    setColor(e.target.value);
  }

  return (
    <div className="color-picker-container">
      <h1>Choose Your Hue</h1>

      <div
        className="color-change"
        style={{ backgroundColor: color }}
      >
        {}
        <img
          src={pixelImg}
          alt="Overlay"
          className="overlay-img"
        />
      </div>

      <p>Selected Color: {color}</p>

        <div className="color-input-row">
            <label>Select a Color: </label>
            <input type="color" value={color} onChange={handleChangeColor} />
        </div>

    </div>
  );
}

export default ColorPicker;
