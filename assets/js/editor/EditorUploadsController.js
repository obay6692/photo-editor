import React, { useEffect, useState, useContext } from "react";
import { CanvasContext } from "./CanvasContext"; // Assume you have a canvas context
import { fetchAllPhotos } from "./api"; // API helper for fetching all photos

const EditorUploads = () => {
  const { openImage } = useContext(CanvasContext); // Access canvas context for image opening
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const response = await fetchAllPhotos();
        setPhotos(response.data);
      } catch (error) {
        console.error("Error fetching photos:", error);
      }
    };

    // Fetch photos on component mount
    fetchPhotos();

    // Handle custom events (e.g., photo upload)
    const handlePhotoUpload = (event) => {
      const { uploaded } = event.detail; // Assume photo upload data is passed in the event detail
      if (uploaded && uploaded.length) {
        setPhotos((prevPhotos) => [uploaded[0], ...prevPhotos]);
        openImage(uploaded[0]);
      }
    };

    // Listen for uploaded photo events
    window.addEventListener("photos.uploaded", handlePhotoUpload);

    return () => {
      window.removeEventListener("photos.uploaded", handlePhotoUpload);
    };
  }, [openImage]);

  const handleOpenImage = (photo) => {
    openImage(photo.absoluteUrl);
  };

  return (
    <div>
      <h1>Uploaded Photos</h1>
      <div>
        {photos.length === 0 ? (
          <p>No photos available</p>
        ) : (
          <ul>
            {photos.map((photo) => (
              <li key={photo.id} onClick={() => handleOpenImage(photo)}>
                <img src={photo.thumbnailUrl} alt={photo.name} />
                <p>{photo.name}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default EditorUploads;
