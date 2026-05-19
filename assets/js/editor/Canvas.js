import React, { useEffect, useRef, useState } from "react";
import { fabric } from "fabric";

const CanvasEditor = ({ imageUrl, blankCanvasSize }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const viewportRef = useRef(null);
  const [fabricCanvas, setFabricCanvas] = useState(null);
  const [currentZoom, setCurrentZoom] = useState(1);
  const [mainImage, setMainImage] = useState(null);
  const minWidth = 50;
  const minHeight = 50;

  useEffect(() => {
    // Initialize the canvas
    const canvas = new fabric.Canvas("canvas");
    setFabricCanvas(canvas);

    // Configure Fabric.js settings
    fabric.Object.prototype.borderColor = "#2196F3";
    fabric.Object.prototype.cornerColor = "#2196F3";
    fabric.Object.prototype.transparentCorners = false;

    canvas.selection = false;

    // Set up resize listener
    const handleResize = () => {
      fitToScreen(canvas);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      canvas.dispose();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (fabricCanvas) {
      if (imageUrl) {
        loadMainImage(fabricCanvas, imageUrl);
      } else if (blankCanvasSize) {
        openNewCanvas(fabricCanvas, blankCanvasSize.width, blankCanvasSize.height);
      }
    }
  }, [fabricCanvas, imageUrl, blankCanvasSize]);

  const loadMainImage = (canvas, url) => {
    fabric.util.loadImage(url, (img) => {
      const image = new fabric.Image(img, {
        lockMovementX: true,
        lockMovementY: true,
        lockRotation: true,
        lockScalingX: true,
        lockScalingY: true,
        selectable: false,
        hasControls: false,
      });

      canvas.clear();
      canvas.add(image);
      image.center();
      image.setCoords();

      setMainImage(image);
      canvas.renderAll();
      fitToScreen(canvas);
    });
  };

  const openNewCanvas = (canvas, width, height) => {
    const adjustedWidth = Math.max(width, minWidth);
    const adjustedHeight = Math.max(height, minHeight);

    canvas.clear();
    canvas.setWidth(adjustedWidth);
    canvas.setHeight(adjustedHeight);

    fitToScreen(canvas);
    canvas.renderAll();
  };

  const fitToScreen = (canvas) => {
    if (!viewportRef.current) return;

    const maxWidth = viewportRef.current.offsetWidth - 40;
    const maxHeight = viewportRef.current.offsetHeight - 120;

    const scale = Math.min(maxWidth / canvas.width, maxHeight / canvas.height);

    canvas.setZoom(scale);
    setCurrentZoom(scale);
  };

  const getDataURL = () => {
    if (!fabricCanvas) return null;

    return fabricCanvas.toDataURL({
      multiplier: 1 / currentZoom,
    });
  };

  return (
    <div ref={containerRef} style={{ position: "relative", width: "100%", height: "100%" }}>
      <div id="viewport" ref={viewportRef} style={{ width: "100%", height: "100%" }}>
        <canvas id="canvas" ref={canvasRef}></canvas>
      </div>
    </div>
  );
};

export default CanvasEditor;
