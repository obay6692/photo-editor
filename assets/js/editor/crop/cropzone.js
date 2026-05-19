import React, { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';

const CropZone = ({ canvas }) => {
  const [rect, setRect] = useState(null);
  const [grid, setGrid] = useState(null);
  const [overlay, setOverlay] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [initiated, setInitiated] = useState(false);
  const minHeight = 25;
  const minWidth = 25;
  const lastScale = useRef({ x: 1, y: 1 });

  useEffect(() => {
    if (canvas) {
      attachEvents();
    }
    return () => {
      remove();
    };
  }, [canvas]);

  const drawMainZone = () => {
    const { width, height, left, top } = getOptimalDimensions();

    const newRect = new fabric.Rect({
      fill: 'transparent',
      stroke: 'rgba(255, 255, 255, 0.6)',
      hasBorders: false,
      width,
      height,
      left,
      top,
      hasRotatingPoint: false,
      name: 'cropzone',
      cornerColor: 'rgba(255, 255, 255, 0.6)',
      transparentCorners: false,
      selectable: true,
    });

    canvas.add(newRect);
    canvas.setActiveObject(newRect);
    setRect(newRect);
  };

  const getOptimalDimensions = () => {
    const width = canvas.width / 2;
    const height = canvas.height / 2;
    const left = canvas.width / 4;
    const top = canvas.height / 4;

    return { width, height, left, top };
  };

  const constrainWithinCanvas = (object) => {
    const maxX = canvas.width - object.width;
    const maxY = canvas.height - object.height;

    if (object.left < 0) object.set('left', 0);
    if (object.top < 0) object.set('top', 0);
    if (object.left > maxX) object.set('left', maxX);
    if (object.top > maxY) object.set('top', maxY);
  };

  const constrainWithinCanvasOnScaling = (object) => {
    const { x, y } = lastScale.current;
    if (object.left < 0 || object.left + object.width > canvas.width) {
      object.setScaleX(x);
    }
    if (object.top < 0 || object.top + object.height > canvas.height) {
      object.setScaleY(y);
    }
    lastScale.current = { x: object.getScaleX(), y: object.getScaleY() };
  };

  const attachEvents = () => {
    canvas.on('mouse:down', onMouseDown);
    canvas.on('mouse:move', onMouseMove);
    canvas.on('mouse:up', onMouseUp);
  };

  const onMouseDown = (event) => {
    if (event.target && event.target.name === 'cropzone') return;
    setDragging(true);
  };

  const onMouseMove = (event) => {
    if (!dragging) return;
    // Implement resizing logic here
  };

  const onMouseUp = () => {
    setDragging(false);
    if (rect) {
      constrainWithinCanvas(rect);
      rect.setCoords();
    }
  };

  const remove = () => {
    canvas.off('mouse:down', onMouseDown);
    canvas.off('mouse:move', onMouseMove);
    canvas.off('mouse:up', onMouseUp);

    if (rect) canvas.remove(rect);
    if (grid) canvas.remove(grid);
    if (overlay) canvas.remove(overlay);

    canvas.renderAll();
    setInitiated(false);
  };

  const addCropZone = () => {
    drawMainZone();
    // Add other elements like grid and overlay
    setInitiated(true);
  };

  return (
    <div>
      <button onClick={addCropZone}>Add Crop Zone</button>
      <button onClick={remove}>Remove Crop Zone</button>
    </div>
  );
};

export default CropZone;
