import React, { useState, useEffect, useRef } from "react";

// Helper functions
const animate = ({ duration, delta, step, complete }) => {
  const start = new Date();
  const id = setInterval(() => {
    const timePassed = new Date() - start;
    let progress = timePassed / duration;
    if (progress > 1) progress = 1;

    const deltaValue = delta(progress);
    step(deltaValue);

    if (progress === 1) {
      clearInterval(id);
      complete && complete();
    }
  }, 10);
};

const fadeIn = (element, { duration, complete }) => {
  animate({
    duration,
    delta: (progress) => 0.5 - Math.cos(progress * Math.PI) / 2,
    step: (delta) => (element.style.opacity = delta),
    complete,
  });
};

const fadeOut = (element, { duration, complete }) => {
  animate({
    duration,
    delta: (progress) => 0.5 - Math.cos(progress * Math.PI) / 2,
    step: (delta) => (element.style.opacity = 1 - delta),
    complete,
  });
};

// PixieEditor Component
const PixieEditor = ({ options = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [params, setParams] = useState(options);
  const frameRef = useRef(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${params.path}/assets/css/integrate.css`;
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, [params.path]);

  const open = (newOptions) => {
    setParams((prev) => ({ ...prev, ...newOptions }));
    setIsOpen(true);
  };

  const close = () => {
    const container = document.getElementById("pixie-editor-container");
    fadeOut(container, {
      duration: params.closeDelay || 400,
      complete: () => {
        container.style.display = "none";
        setIsOpen(false);
        params.onClose && params.onClose();
      },
    });
  };

  useEffect(() => {
    if (isOpen) {
      const container = document.getElementById("pixie-editor-container");
      container.style.display = "block";
      fadeIn(container, { duration: params.openDelay || 400 });
    }
  }, [isOpen, params.openDelay]);

  return (
    <>
      <section id="pixie-editor-container" style={{ display: "none" }}>
        <div id="pixie-frame-container">
          <div id="pixie-editor-header">
            Pixie Editor
            <div className="pixie-close" onClick={close}>
              &times;
            </div>
          </div>
          <iframe ref={frameRef} src={`${params.path}/index.html`} />
        </div>
      </section>
    </>
  );
};

// Usage
const App = () => {
  const pixieRef = useRef(null);

  const handleOpen = () => {
    pixieRef.current.open({ url: "path/to/image.jpg" });
  };

  return (
    <div>
      <button onClick={handleOpen}>Open Pixie</button>
      <PixieEditor
        ref={pixieRef}
        options={{
          path: "pixie",
          onClose: () => console.log("Pixie closed"),
          onLoad: () => console.log("Pixie loaded"),
        }}
      />
    </div>
  );
};

export default App;
