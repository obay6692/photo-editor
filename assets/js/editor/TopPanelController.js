import React, { useState, useEffect, useCallback } from 'react';
import { Dialog } from '@mui/material'; // For dialog functionality (you can replace with any library)
import { fabric } from 'fabric'; // Assuming you are using the fabric.js library
import { Saver } from './Saver'; // Import the saver functionality

const TopPanel = () => {
  const [history, setHistory] = useState({});
  const [isDemo, setIsDemo] = useState(false);
  const [canvas, setCanvas] = useState(null);
  const [openImageMode, setOpenImageMode] = useState('open');
  const [canvasWidth, setCanvasWidth] = useState(800);
  const [canvasHeight, setCanvasHeight] = useState(600);
  const [imageName, setImageName] = useState('image');
  const [imageType, setImageType] = useState('jpeg');
  const [imageQuality, setImageQuality] = useState(8);
  const [objectsPanelOpen, setObjectsPanelOpen] = useState(true);
  const [historyPanelOpen, setHistoryPanelOpen] = useState(false);
  const [canOpenImage, setCanOpenImage] = useState(false);

  const [isUploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [isSaveDialogOpen, setSaveDialogOpen] = useState(false);

  useEffect(() => {
    // Assuming canvas and history objects are initialized here
    // setCanvas(new fabric.Canvas(...));
    // setHistory({...});
  }, []);

  const togglePanel = (name) => {
    if (name === 'objects') {
      setObjectsPanelOpen(!objectsPanelOpen);
    }
    if (name === 'history') {
      setHistoryPanelOpen(!historyPanelOpen);
    }
  };

  const transformOpen = (name, e) => {
    const panel = document.getElementById(name);
    panel.classList.remove('transition-out', 'transition-in');
    panel.style.display = 'block';
    transformToClickElement(panel, e);

    setTimeout(() => {
      panel.classList.add('transition-in');
      panel.style.transform = '';
      e.currentTarget.blur();
    }, 0);
  };

  const transformClose = (name, e) => {
    const panel = document.getElementById(name);
    panel.classList.add('transition-out');
    panel.classList.remove('transition-in');
    transformToClickElement(panel, e);

    panel.addEventListener('transitionend', () => {
      panel.style.display = 'none';
      panel.style.transform = '';
      panel.classList.remove('transition-out');
      e.currentTarget.blur();
    });
  };

  const transformToClickElement = (panel, e) => {
    const clickRect = e.target.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();

    const scaleX = Math.min(0.5, clickRect.width / panelRect.width);
    const scaleY = Math.min(0.5, clickRect.height / panelRect.height);

    panel.style.transform = `translate3d(${(-panelRect.left + clickRect.left + clickRect.width / 2 - panelRect.width / 2)}px, ${(-panelRect.top + clickRect.top + clickRect.height / 2 - panelRect.height / 2)}px, 0) scale(${scaleX},${scaleY})`;
  };

  const openUploadDialog = (e) => {
    setUploadDialogOpen(true);
  };

  const closeUploadDialog = () => {
    setCanOpenImage(false);
    setOpenImageMode('open');
    setUploadDialogOpen(false);
  };

  const openSaveDialog = (e) => {
    // Trigger the save dialog or a custom save function
    setSaveDialogOpen(true);
  };

  const createNewCanvas = (width, height) => {
    // Open a new canvas here
    setCanvasWidth(width);
    setCanvasHeight(height);
    closeUploadDialog();
  };

  const openSampleImage = () => {
    canvas.loadMainImage('assets/images/lotus.jpg');
    closeUploadDialog();
  };

  const saveImage = (e) => {
    Saver.saveImage(imageType, imageQuality, imageName, e);
  };

  const showImagePreview = (url) => {
    if (url.substring(0, 4) !== 'data') {
      setCanOpenImage(false);
      canvas.fabric.clear();
      history.load(JSON.parse(url));
      closeUploadDialog();
      return;
    }

    fabric.util.loadImage(url, (image) => {
      if (image) {
        setCanOpenImage(true);
        document.querySelector('.img-preview').innerHTML = '';
        document.querySelector('.img-preview').append(image);
      } else {
        setCanOpenImage(false);
      }
    });
  };

  const openImage = () => {
    const url = document.querySelector('.img-preview img').src;
    if (!url || !canOpenImage) return;

    if ((!canvas.fabric._objects.length || !canvas.mainImage)) {
      canvas.fabric.clear();
      canvas.loadMainImage(url);
    } else {
      canvas.openImage(url);
    }

    closeUploadDialog();
  };

  return (
    <div>
      <button onClick={openUploadDialog}>Upload Image</button>
      <Dialog open={isUploadDialogOpen} onClose={closeUploadDialog}>
        {/* Your upload dialog content */}
      </Dialog>

      <button onClick={openSaveDialog}>Save Image</button>
      <Dialog open={isSaveDialogOpen} onClose={() => setSaveDialogOpen(false)}>
        {/* Your save dialog content */}
      </Dialog>

      {/* Other UI elements */}
      <button onClick={() => togglePanel('objects')}>Toggle Objects Panel</button>
      <button onClick={() => togglePanel('history')}>Toggle History Panel</button>

      <button onClick={() => transformOpen('transformPanel', event)}>Transform Open</button>
      <button onClick={() => transformClose('transformPanel', event)}>Transform Close</button>
    </div>
  );
};

export default TopPanel;
