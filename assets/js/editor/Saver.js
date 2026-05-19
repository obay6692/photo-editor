import React, { useState, useEffect } from 'react';

// Assuming canvas and cropper objects are passed as props or managed globally
const Saver = ({ canvas, cropper, history, rootScope, saveUrl, onSave, replaceOriginal, image }) => {
  const [imageFormat, setImageFormat] = useState('png');
  const [imageQuality, setImageQuality] = useState(8);

  const saveImage = (format, quality, name, e) => {
    canvas.fabric.deactivateAll();
    cropper.stop();

    if (rootScope.isDemo) {
      return handleDemoSiteSave(e);
    }

    if (rootScope.isIntegrationMode) {
      return handleIntegrationModeSave(format, quality, name);
    }

    saveToComputer(format, quality, name);
  };

  const handleIntegrationModeSave = (format, quality, name) => {
    canvas.zoom(1);
    const data = getDataUrl(format, quality);

    handleCallbacks(data, name);

    // Close modal dialog and pixie in integration mode
    rootScope.pixie.close();
  };

  const saveToComputer = (format, quality, name) => {
    canvas.zoom(1);

    const data = getDataUrl(format, quality);

    handleCallbacks(data, name);

    // browser supports HTML5 download attribute
    if (typeof document.createElement('a').download !== 'undefined') {
      const link = document.createElement('a');
      link.download = (name || 'image') + '.' + format;
      link.href = data;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // Canvas blob and file saver workaround
      canvas.fabric.lowerCanvasEl.toBlob((blob) => {
        saveAs(blob, name + '.' + format);
      }, 'image/' + format, quality);
    }
  };

  const handleCallbacks = (data, name) => {
    // Replace image src with new data URL in the original window
    if (replaceOriginal && image) {
      image.src = data;
    }

    // Send image data to user-specified URL
    if (saveUrl) {
      fetch(saveUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data, name }),
      });
    }

    // Trigger onSave callback if provided
    if (onSave) {
      const img = image || new Image();
      img.src = data;
      onSave(data, img, name);
    }
  };

  const handleDemoSiteSave = (e) => {
    // Trigger animation for demo site save
    const demoAlert = document.querySelector('.demo-alert');
    demoAlert.classList.add('animated', 'shake');
    demoAlert.addEventListener(rootScope.animationEndEvent, () => {
      demoAlert.classList.remove('animated', 'shake');
      e.target.blur();
    });
  };

  const getDataUrl = (format, quality) => {
    if (format === 'json') {
      return 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(history.getCurrentCanvasState()));
    }

    return canvas.fabric.toDataURL({
      format: format || 'png',
      quality: (quality || 8) / 10,
    });
  };

  return (
    <div>
      <h1>Save Image</h1>
      <button onClick={(e) => saveImage(imageFormat, imageQuality, 'image', e)}>Save Image</button>
    </div>
  );
};

export default Saver;
