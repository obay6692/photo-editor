import React, { useState, useEffect, useCallback } from 'react';

const ZoomController = ({ canvas }) => {
  const [zoom, setZoom] = useState(1);
  const [maxScale, setMaxScale] = useState(200);
  const [minScale, setMinScale] = useState(30);

  const fitToScreen = useCallback(() => {
    setZoom(canvas.currentZoom * 100);

    let oWidth, oHeight;

    if (canvas.mainImage) {
      oWidth = canvas.mainImage.originalState.width;
      oHeight = canvas.mainImage.originalState.height;
    } else {
      oWidth = canvas.original.width;
      oHeight = canvas.original.height;
    }

    const max = Math.min(3582 / oHeight, 5731 / oWidth) * 100;
    const min = Math.min(141 / oHeight, 211 / oWidth) * 100;

    setMaxScale(Math.ceil(max));
    setMinScale(Math.ceil(min));

    canvas.zoom(canvas.currentZoom);
  }, [canvas]);

  useEffect(() => {
    // Event listeners equivalent to `$rootScope.$on` in AngularJS
    const handleImageLoaded = () => fitToScreen();
    const handleCanvasOpened = () => fitToScreen();
    const handleHistoryLoaded = () => setZoom(canvas.currentScale * 100);

    canvas.addEventListener('editor.mainImage.loaded', handleImageLoaded);
    canvas.addEventListener('canvas.openedNew', handleCanvasOpened);
    canvas.addEventListener('history.loaded', handleHistoryLoaded);

    return () => {
      // Cleanup event listeners
      canvas.removeEventListener('editor.mainImage.loaded', handleImageLoaded);
      canvas.removeEventListener('canvas.openedNew', handleCanvasOpened);
      canvas.removeEventListener('history.loaded', handleHistoryLoaded);
    };
  }, [canvas, fitToScreen]);

  useEffect(() => {
    // Watch canvas currentZoom and update zoom state
    const updateZoom = () => {
      const canvasZoom = canvas.currentZoom * 100;
      if (canvasZoom !== zoom) {
        setZoom(canvasZoom);
      }
    };

    updateZoom();
  }, [canvas.currentZoom, zoom]);

  const doZoom = () => {
    canvas.zoom(zoom / 100);
  };

  const getCurrentZoom = () => {
    return Math.round(canvas.currentZoom * 100);
  };

  return (
    <div>
      <div>
        <label>Zoom: {zoom}%</label>
        <input
          type="range"
          min={minScale}
          max={maxScale}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
        />
      </div>
      <button onClick={doZoom}>Apply Zoom</button>
      <div>Current Zoom: {getCurrentZoom()}%</div>
    </div>
  );
};

export default ZoomController;
