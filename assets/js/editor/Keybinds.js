import React, { createContext, useContext, useEffect, useState } from 'react';
import { CanvasContext } from './CanvasContext'; // Assume CanvasContext provides canvas state

// Create a Context for Keybinds
const KeybindsContext = createContext();

// Create a custom hook to use the KeybindsContext
export const useKeybinds = () => {
  return useContext(KeybindsContext);
};

// Keybinds Provider Component
export const KeybindsProvider = ({ children }) => {
  const { fabric } = useContext(CanvasContext); // Assuming canvas context provides fabric
  const [isKeybindsEnabled, setIsKeybindsEnabled] = useState(false);

  useEffect(() => {
    if (fabric && isKeybindsEnabled) {
      // Initialize keybinds when fabric is available and keybinds are enabled
      document.addEventListener('keydown', handleKeyDown);

      // Cleanup event listener on component unmount
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [fabric, isKeybindsEnabled]);

  const handleKeyDown = (e) => {
    e = e || window.event;

    if ([37, 38, 39, 40].includes(e.keyCode)) {
      moveObject(e);
    }
    if (e.keyCode === 46) {
      deleteObject();
    }
  };

  const deleteObject = () => {
    const activeObject = fabric.getActiveObject();
    if (activeObject) {
      fabric.remove(activeObject);
      fabric.renderAll();
    }
  };

  const moveObject = (e) => {
    const movementDelta = 2;
    const activeObject = fabric.getActiveObject();
    const activeGroup = fabric.getActiveGroup();

    let direction = 0;
    switch (e.keyCode) {
      case 37: // Left arrow
        direction = -movementDelta;
        break;
      case 39: // Right arrow
        direction = movementDelta;
        break;
      case 38: // Up arrow
        direction = -movementDelta;
        break;
      case 40: // Down arrow
        direction = movementDelta;
        break;
      default:
        return;
    }

    if (activeObject) {
      const newLeft = activeObject.get('left') + direction;
      activeObject.set('left', newLeft);
    } else if (activeGroup) {
      const newLeft = activeGroup.get('left') + direction;
      activeGroup.set('left', newLeft);
    }

    if (activeObject || activeGroup) {
      if (activeObject) activeObject.setCoords();
      if (activeGroup) activeGroup.setCoords();
      fabric.renderAll();
    }
  };

  const initKeybinds = () => {
    setIsKeybindsEnabled(true);
  };

  const destroyKeybinds = () => {
    setIsKeybindsEnabled(false);
  };

  return (
    <KeybindsContext.Provider
      value={{
        initKeybinds,
        destroyKeybinds,
      }}
    >
      {children}
    </KeybindsContext.Provider>
  );
};
