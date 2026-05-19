import React, { createContext, useContext, useState } from 'react';
import { CanvasContext } from './CanvasContext'; // Assume you have a CanvasContext providing canvas state

// Create a Context for History
const HistoryContext = createContext();

// Create a custom hook to use the HistoryContext
export const useHistory = () => {
  return useContext(HistoryContext);
};

// History Provider Component
export const HistoryProvider = ({ children }) => {
  const { fabric, zoom, original, setFabricState, fitToScreen } = useContext(CanvasContext); // Use canvas context
  const [history, setHistory] = useState({
    all: [],
    ignored: [],
  });

  const add = (name, icon, ignore) => {
    const prop = ignore ? 'ignored' : 'all';

    if (prop === 'ignored') {
      // Avoid duplicates in ignored array
      const updatedIgnored = history.ignored.filter((item) => item.name !== name);
      history.ignored = updatedIgnored;
    }

    const newHistoryItem = {
      name,
      state: fabric.toJSON(['selectable', 'name']),
      index: history.all.length + 1,
      icon,
      zoom,
      canvasWidth: original.width || fabric.getWidth(),
      canvasHeight: original.height || fabric.getHeight(),
    };

    setHistory((prevHistory) => ({
      ...prevHistory,
      [prop]: [newHistoryItem, ...prevHistory[prop]],
    }));
  };

  const get = (name, prop = 'ignored') => {
    return history[prop].find((item) => item.name === name);
  };

  const getCurrentCanvasState = () => {
    return {
      state: fabric.toJSON(['selectable', 'name']),
      index: history.all.length + 1,
      zoom,
      canvasWidth: original.width || fabric.getWidth(),
      canvasHeight: original.height || fabric.getHeight(),
    };
  };

  const load = (item) => {
    if (typeof item === 'string') {
      item = get(item);
    }

    if (!item) return;

    setTimeout(() => {
      fabric.loadFromJSON(item.state, () => {
        fabric.forEachObject((obj) => {
          // Reapply any filters the object used to have
          if (obj.applyFilters && obj.filters.length) {
            obj.applyFilters(fabric.renderAll.bind(fabric));
          }

          // Assign new reference to mainImage property
          if (obj.name === 'mainImage') {
            canvas.mainImage = obj;
          }
        });

        fabric.setZoom(1);

        if (item.canvasWidth && item.canvasHeight) {
          fabric.setWidth(item.canvasWidth);
          fabric.setHeight(item.canvasHeight);
          original.width = item.canvasWidth;
          original.height = item.canvasHeight;
        }

        fabric.renderAll();
        fabric.calcOffset();
        fitToScreen();
      });
    }, 30);
  };

  return (
    <HistoryContext.Provider value={{ history, add, get, getCurrentCanvasState, load }}>
      {children}
    </HistoryContext.Provider>
  );
};
