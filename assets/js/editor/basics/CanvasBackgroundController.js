import React, { useState } from 'react';

const CanvasBackgroundController = ({ canvas, history, onClosePanel }) => {
  const [backgroundColor, setBackgroundColor] = useState('');

  const setBackground = (color) => {
    canvas.fabric.setBackgroundColor(color);
    canvas.fabric.renderAll();
  };

  const apply = () => {
    onClosePanel();
    history.add('Canvas Color', 'format-color-fill');
  };

  const cancel = () => {
    onClosePanel();
    canvas.fabric.setBackgroundColor('');
    canvas.fabric.renderAll();
  };

  return (
    <div className="canvas-background-controller">
      <label>
        Background Color:
        <input
          type="color"
          value={backgroundColor}
          onChange={(e) => {
            setBackgroundColor(e.target.value);
            setBackground(e.target.value);
          }}
        />
      </label>
      <div className="actions">
        <button onClick={apply}>Apply</button>
        <button onClick={cancel}>Cancel</button>
      </div>
    </div>
  );
};

export default CanvasBackgroundController;
