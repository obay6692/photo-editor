import React, { useEffect, useState } from "react";

const CropController = ({ cropper, cropzone, activePanel, setActivePanel, onTabChange }) => {
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    // Handle tab changes
    const handleTabChange = (newTab, oldTab) => {
      if (oldTab === "basics" && newTab !== "basics") {
        cropper.stop();
      }
    };

    onTabChange(handleTabChange);

    // Watch for active panel changes
    const handleActivePanelChange = (newPanel, oldPanel) => {
      if (newPanel !== "crop" && oldPanel === "crop") {
        cropzone.remove();
      }
    };

    if (activePanel) {
      handleActivePanelChange(activePanel, null);
    }

    return () => {
      onTabChange(null); // Cleanup on unmount
    };
  }, [cropper, cropzone, activePanel, onTabChange]);

  useEffect(() => {
    // Handle cropzone changes
    const handleCropzoneAdded = () => {
      setWidth(Math.round(cropzone.rect.width));
      setHeight(Math.round(cropzone.rect.height));
    };

    cropzone.on("added", handleCropzoneAdded);

    return () => {
      cropzone.off("added", handleCropzoneAdded); // Cleanup
    };
  }, [cropzone]);

  return (
    <div>
      <h2>Crop Panel</h2>
      <div>
        <p>Width: {width}px</p>
        <p>Height: {height}px</p>
      </div>
    </div>
  );
};

export default CropController;
