import React, { useState } from "react";

const ResizeController = ({ canvas, history, openPanel }) => {
  const [constrainProportions, setConstrainProportions] = useState(true);
  const [percent, setPercent] = useState(100);
  const [width, setWidth] = useState(100);
  const [height, setHeight] = useState(100);
  const [usePercentages, setUsePercentages] = useState(false);

  const startResizer = (event) => {
    setWidth(usePercentages ? 100 : Math.ceil(canvas.original.width));
    setHeight(usePercentages ? 100 : Math.ceil(canvas.original.height));
    history.add("beforeResize", false, true);
    canvas.zoom(1);
    openPanel("resize", event);
  };

  const togglePercentages = (usePercent) => {
    if (usePercent) {
      setWidth((width / canvas.original.width) * 100);
      setHeight((height / canvas.original.height) * 100);
    } else {
      setWidth((width * canvas.original.width) / 100);
      setHeight((height * canvas.original.height) / 100);
    }
    setUsePercentages(usePercent);
  };

  const applyResize = () => {
    const currentWidth = Math.ceil(canvas.original.width);
    const currentHeight = Math.ceil(canvas.original.height);
    const newWidth = Math.ceil(width);
    const newHeight = Math.ceil(height);

    if (currentWidth === newWidth && currentHeight === newHeight) return;

    const widthScale = usePercentages
      ? width / 100
      : width / canvas.original.width;
    const heightScale = usePercentages
      ? height / 100
      : height / canvas.original.height;

    resize(widthScale, heightScale);

    history.add("resize", "open-width");
    canvas.fitToScreen();
  };

  const closePanel = () => {
    canvas.fitToScreen();
  };

  const aspectToHeight = (newWidth) => {
    if (!constrainProportions) return;
    if (usePercentages) {
      setHeight(newWidth);
    } else {
      const wRatio = parseFloat(
        (canvas.original.width / newWidth).toPrecision(3)
      );
      setHeight(Math.ceil(canvas.original.height / wRatio));
    }
  };

  const aspectToWidth = (newHeight) => {
    if (!constrainProportions) return;
    if (usePercentages) {
      setWidth(newHeight);
    } else {
      const hRatio = parseFloat(
        (canvas.original.height / newHeight).toPrecision(3)
      );
      setWidth(Math.floor(canvas.original.width / hRatio));
    }
  };

  const resize = (widthScale, heightScale) => {
    const newHeight = Math.round(canvas.original.height * heightScale);
    const newWidth = Math.round(canvas.original.width * widthScale);

    canvas.fabric.setHeight(newHeight);
    canvas.fabric.setWidth(newWidth);
    canvas.original.width = newWidth;
    canvas.original.height = newHeight;

    const objects = canvas.fabric.getObjects();
    objects.forEach((obj) => {
      obj.scaleX *= widthScale;
      obj.scaleY *= heightScale;
      obj.left *= widthScale;
      obj.top *= heightScale;
      obj.setCoords();
    });

    canvas.fabric.renderAll();
  };

  return (
    <div>
      <button onClick={startResizer}>Start Resizer</button>

      <div>
        <label>
          Use Percentages:
          <input
            type="checkbox"
            checked={usePercentages}
            onChange={(e) => togglePercentages(e.target.checked)}
          />
        </label>
      </div>

      <div>
        <label>
          Constrain Proportions:
          <input
            type="checkbox"
            checked={constrainProportions}
            onChange={(e) => setConstrainProportions(e.target.checked)}
          />
        </label>
      </div>

      <div>
        <label>
          Width:
          <input
            type="number"
            value={width}
            onChange={(e) => {
              const newWidth = Number(e.target.value);
              setWidth(newWidth);
              aspectToHeight(newWidth);
            }}
          />
        </label>
      </div>

      <div>
        <label>
          Height:
          <input
            type="number"
            value={height}
            onChange={(e) => {
              const newHeight = Number(e.target.value);
              setHeight(newHeight);
              aspectToWidth(newHeight);
            }}
          />
        </label>
      </div>

      <button onClick={applyResize}>Apply</button>
      <button onClick={closePanel}>Close</button>
    </div>
  );
};

export default ResizeController;
