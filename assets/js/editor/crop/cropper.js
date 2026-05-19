import React, { useState, useEffect } from "react";

const useCropper = (cropzone, canvas, history, setActivePanel, openPanel) => {
  const start = (e) => {
    if (cropzone.initiated) return;

    cropzone.add();
    openPanel("crop", e);
  };

  const stop = () => {
    cropzone.remove();
    setActivePanel(false);
  };

  const crop = () => {
    if (!cropzone.initiated) return false;

    cropzone.hide();

    const image = new Image();

    image.onload = function () {
      const fabricImage = new fabric.Image(this, canvas.imageStatic);
      fabricImage.name = "mainImage";

      if (canvas.mainImage) canvas.mainImage.remove();

      canvas.fabric.clear();
      canvas.fabric.setWidth(Math.ceil(cropzone.rect.getWidth()));
      canvas.fabric.setHeight(Math.ceil(cropzone.rect.getHeight()));

      canvas.fabric.add(fabricImage);
      fabricImage.moveTo(0);
      fabricImage.center();

      canvas.mainImage = fabricImage;
      cropzone.remove();

      history.add("crop", "crop");

      setActivePanel(false);
    };

    canvas.zoom(1);

    const cropActions = {
      left: cropzone.rect.getLeft(),
      top: cropzone.rect.getTop(),
      width: Math.ceil(cropzone.rect.getWidth()),
      height: Math.ceil(cropzone.rect.getHeight()),
    };

    const imageData = canvas.fabric.toDataURL({
      left: cropActions.left,
      top: cropActions.top,
      width: cropActions.width,
      height: cropActions.height,
    });

    image.src = imageData;

    canvas.original.width = cropActions.width;
    canvas.original.height = cropActions.height;
  };

  return { start, stop, crop };
};

const CropperComponent = ({ cropzone, canvas, history, activePanel, setActivePanel, openPanel }) => {
  const { start, stop, crop } = useCropper(cropzone, canvas, history, setActivePanel, openPanel);

  useEffect(() => {
    if (activePanel !== "crop") {
      stop();
    }
  }, [activePanel, stop]);

  return (
    <div>
      <h2>Crop Tool</h2>
      <button onClick={(e) => start(e)}>Start Crop</button>
      <button onClick={crop}>Apply Crop</button>
      <button onClick={stop}>Cancel Crop</button>
    </div>
  );
};

export default CropperComponent;
