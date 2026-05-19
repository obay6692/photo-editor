import React, { useEffect, useState, useContext } from "react";
import { CanvasContext } from "./CanvasContext"; // Assume you have a canvas context
import { RootContext } from "./RootContext"; // Shared root context for app-wide data
import { fetchPhoto, savePhoto, updatePhoto } from "./api"; // API helpers for HTTP requests

const Editor = ({ match }) => {
  const { canvas, initializeCanvas, destroyCanvas, loadMainImage, loadFromJSON } =
    useContext(CanvasContext);
  const { userPreset, editorCustomActions, setEditorCustomActions, setStarted } =
    useContext(RootContext);

  const [activePhoto, setActivePhoto] = useState({});
  const [ajaxInProgress, setAjaxInProgress] = useState(false);

  const getDesignPayload = (photo) => {
    canvas.deactivateAll().renderAll();
    const fabricData = JSON.stringify(canvas.toDatalessJSON(["selectable", "name"]));
    const extension = editorCustomActions.roundCorners ? "png" : photo.extension || "png";
    const imageData = canvas.toDataURL({ format: extension, quality: 1 });
    const dimensions = canvas.original;

    return {
      id: photo.id,
      name: photo.name || userPreset.name,
      folder_id: photo.folder_id,
      serialized_editor_state: fabricData,
      imageData,
      width: dimensions.width,
      height: dimensions.height,
      extension,
    };
  };

  const saveImage = async () => {
    setAjaxInProgress(true);
    const payload = getDesignPayload(activePhoto);

    try {
      let response;
      if (payload.id) {
        response = await updatePhoto(payload);
      } else {
        response = await savePhoto(payload);
      }
      setActivePhoto(response.data);
      // Toast or success message
    } catch (error) {
      console.error("Error saving image:", error);
    } finally {
      setAjaxInProgress(false);
    }
  };

  useEffect(() => {
    const initializeEditor = async () => {
      initializeCanvas();

      if (match.params.id) {
        try {
          const photo = await fetchPhoto(match.params.id);
          setActivePhoto(photo);

          if (photo.serialized_editor_state) {
            loadFromJSON(photo, loadCustomActions);
          } else {
            loadMainImage(photo.originalUrl);
          }
        } catch (error) {
          console.error("Error loading photo:", error);
        }
      } else {
        canvas.openNew(userPreset.width, userPreset.height, userPreset.name);
      }

      setStarted(true);
    };

    initializeEditor();

    return () => {
      destroyCanvas();
      setStarted(false);
    };
  }, [match.params.id]);

  const loadCustomActions = (photo) => {
    const state = JSON.parse(photo.serialized_editor_state);
    if (state.customActions && Object.keys(state.customActions).length) {
      canvas.clear();
      canvas.zoom(1);
      loadMainImage(photo.absoluteUrl);
    }
  };

  return (
    <div>
      <h1>Editor</h1>
      <button onClick={saveImage} disabled={ajaxInProgress}>
        Save Image
      </button>
    </div>
  );
};

export default Editor;
