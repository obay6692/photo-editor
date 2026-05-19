import React, { useState } from "react";

const RotateController = ({ canvas, history, openPanel }) => {
  const [angle, setAngle] = useState(0);

  const startRotator = (event) => {
    history.add("rotate-original-state", "backup", true);
    openPanel("rotate", event);
  };

  const applyRotation = () => {
    history.add("rotation", "rotate-right");
    setAngle(0);
  };

  const cancel = () => {
    history.load("rotate-original-state");
    setAngle(0);
  };

  const rotateProper = (originalAngle) => {
    canvas.zoom(1);
    const angleInRadians = (canvas.mainImage.getAngle() + originalAngle) * (Math.PI / 180);
    const height =
      Math.abs(canvas.mainImage.getWidth() * Math.sin(angleInRadians)) +
      Math.abs(canvas.mainImage.getHeight() * Math.cos(angleInRadians));
    const width =
      Math.abs(canvas.mainImage.getHeight() * Math.sin(angleInRadians)) +
      Math.abs(canvas.mainImage.getWidth() * Math.cos(angleInRadians));

    canvas.fabric.setWidth(width * canvas.currentZoom);
    canvas.fabric.setHeight(height * canvas.currentZoom);
    canvas.original.height = height;
    canvas.original.width = width;
    canvas.mainImage.center();

    canvas.fabric.forEachObject((obj) => {
      obj.rotate((obj.getAngle() + originalAngle) % 360);
      obj.setCoords();
    });

    canvas.fabric.renderAll();
    canvas.fitToScreen();
  };

  const rotate = (rotationAngle, direction) => {
    if (!rotationAngle || rotationAngle > 360 || rotationAngle < 0) return;

    canvas.fabric.forEachObject((obj) => {
      let newAngle = rotationAngle;

      if (direction === "left") {
        newAngle = obj.getAngle() - 90;
      } else if (direction === "right") {
        newAngle = obj.getAngle() + 90;
      }

      newAngle = newAngle > 360 ? 90 : newAngle < 0 ? 270 : newAngle;

      const resetOrigin =
        (obj.originX !== "center" || obj.originY !== "center") && obj.centeredRotation;

      if (resetOrigin) {
        setOriginToCenter(obj);
      }

      obj.setAngle(newAngle).setCoords();

      if (resetOrigin) {
        setCenterToOrigin(obj);
      }
    });

    canvas.fitToScreen();
    canvas.fabric.renderAll();
  };

  const setOriginToCenter = (obj) => {
    obj._originalOriginX = obj.originX;
    obj._originalOriginY = obj.originY;

    const center = obj.getCenterPoint();

    obj.set({
      originX: "center",
      originY: "center",
      left: center.x,
      top: center.y,
    });
  };

  const setCenterToOrigin = (obj) => {
    const originPoint = obj.translateToOriginPoint(
      obj.getCenterPoint(),
      obj._originalOriginX,
      obj._originalOriginY
    );

    obj.set({
      originX: obj._originalOriginX,
      originY: obj._originalOriginY,
      left: originPoint.x,
      top: originPoint.y,
    });
  };

  return (
    <div>
      <button onClick={startRotator}>Start Rotator</button>
      <button onClick={() => rotate(angle, "left")}>Rotate Left</button>
      <button onClick={() => rotate(angle, "right")}>Rotate Right</button>
      <button onClick={() => applyRotation()}>Apply Rotation</button>
      <button onClick={() => cancel()}>Cancel</button>
      <label>
        Angle:
        <input
          type="number"
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
        />
      </label>
    </div>
  );
};

export default RotateController;
