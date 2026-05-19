import React, { useState, useEffect, createContext, useContext } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { BottomSheet } from "react-spring-bottom-sheet";
import "react-spring-bottom-sheet/dist/style.css";

// Global Context for Shared State
const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [started, setStarted] = useState(false);
  const [isIntegrationMode, setIsIntegrationMode] = useState(false);
  const [activePanel, setActivePanel] = useState(null);
  const [activeTab, setActiveTab] = useState("basics");

  useEffect(() => {
    // Simulating the Angular $rootScope behavior
    try {
      if (window.self !== window.top) {
        const scripts = Array.from(
          document.querySelectorAll("script", window.parent.document)
        );
        const integrationScript = scripts.find((script) =>
          script.src.includes("pixie-integrate")
        );
        if (integrationScript) setIsIntegrationMode(true);
      }
    } catch (error) {
      console.error("Integration mode check failed:", error);
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        started,
        setStarted,
        isIntegrationMode,
        activePanel,
        setActivePanel,
        activeTab,
        setActiveTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

const MainPanel = () => {
  const {
    activePanel,
    setActivePanel,
    activeTab,
    setActiveTab,
  } = useContext(AppContext);

  const openPanel = (name) => {
    setActivePanel(name);
  };

  return (
    <div>
      <button onClick={() => openPanel("examplePanel")}>Open Panel</button>
      {activePanel && (
        <div className="panel">
          <h2>Panel: {activePanel}</h2>
          <button onClick={() => setActivePanel(null)}>Close Panel</button>
        </div>
      )}
      <div>
        <h2>Active Tab: {activeTab}</h2>
      </div>
    </div>
  );
};

const BottomPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleBottomSheet = () => setIsOpen(!isOpen);

  return (
    <>
      <button onClick={toggleBottomSheet}>Open Bottom Sheet</button>
      <BottomSheet open={isOpen} onDismiss={toggleBottomSheet}>
        <div>
          <h2>Bottom Sheet Content</h2>
        </div>
      </BottomSheet>
    </>
  );
};

const App = () => {
  const theme = createTheme({
    palette: {
      primary: {
        main: "#ff5722",
      },
      secondary: {
        main: "#795548",
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <AppProvider>
        <div>
          <h1>React Image Editor</h1>
          <MainPanel />
          <BottomPanel />
        </div>
      </AppProvider>
    </ThemeProvider>
  );
};

export default App;
