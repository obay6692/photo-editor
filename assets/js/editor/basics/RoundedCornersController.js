import React, { useState, useEffect } from "react";
import { fabric } from "fabric";

const RoundedCornersController = ({ canvas, history, openPanel, activePanel, setActivePanel }) => {
  const [radius, setRadius] = useState(50);
  const [rect, setRect] = useState(null);

  const startRoundedCorners = (e) => {
    if (activePanel === "round") return;

    openPanel("round", e);

    const newRect = new fabric.Rect({
      width: canvas.original.width,
      height: canvas.original.height,
      rx: radius,
      ry: radius,
      opacity: 1,
      fill: "transparent",
      name: "rounding-rect",
      stroke: "#fff",
      strokeDashArray: [5, 5],
      selectable: false,
      evented: false,
      ignore: true,
    });

    canvas.fabric.add(newRect);
    canvas.fabric.renderAll();
    setRect(newRect);
  };

  const adjustPreview = () => {
    if (!rect) return;

    rect.set({
      rx: radius,
      ry: radius,
    });

    canvas.fabric.renderAll();
  };

  const cancel = (leavePanel = false) => {
    if (rect) {
      canvas.fabric.remove(rect);
      setRect(null);
    }
    setRadius(50);
    canvas.fabric.renderAll();

    if (!leavePanel) {
      setActivePanel(false);
    }
  };

  const apply = () => {
    const currentRadius = radius;

    if (rect) {
      canvas.fabric.remove(rect);
    }

    canvas.zoom(1);

    canvas.fabric.clipTo = (ctx) => {
      rect.render(ctx);
      canvas.fabric.clipTo = null;
    };

    const data = canvas.fabric.toDataURL();
    canvas.fabric.clear();
    cancel();

    canvas.loadMainImage(data, false, false, false, () => {
      history.add("Round Corners", "panorama-wide-angle");
    });

    setActivePanel(false);
  };

  useEffect(() => {
    const handleTabChanged = (newTab, oldTab) => {
      if (oldTab === "basics" && rect && newTab !== "basics") {
        cancel();
      }
    };

    const handleActivePanelChange = (newPanel, oldPanel) => {
      if (newPanel !== "round" && oldPanel === "round") {
        cancel(true);
      }
    };

    return () => {
      // Clean up listeners if needed
    };
  }, [rect, cancel]);

  return (
    <div>
      <button onClick={startRoundedCorners}>Start Rounded Corners</button>
      <input
        type="range"
        min="0"
        max="100"
        value={radius}
        onChange={(e) => {
          setRadius(Number(e.target.value));
          adjustPreview();
        }}
      />
      <button onClick={apply}>Apply</button>
      <button onClick={() => cancel()}>Cancel</button>
    </div>
  );
};

export default RoundedCornersController;
