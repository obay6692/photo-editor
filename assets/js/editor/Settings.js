import React, { useState, useEffect, useContext } from 'react';

// Create a Context for the settings to provide it globally
const SettingsContext = React.createContext();

const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({});
  
  useEffect(() => {
    // Fetch settings from config.json
    const fetchSettings = async () => {
      try {
        const response = await fetch('config.json');
        const data = await response.json();
        setSettings(data);
        // Emit the settings.ready event (you can replace this with any event or state management system)
        console.log('Settings are ready:', data);
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
    };

    fetchSettings();
  }, []);

  const getSetting = (name) => settings[name];

  return (
    <SettingsContext.Provider value={{ settings, getSetting }}>
      {children}
    </SettingsContext.Provider>
  );
};

// Hook to use settings in any component
const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

// Example component using settings
const ExampleComponent = () => {
  const { settings, getSetting } = useSettings();
  
  // Example usage: get a setting by name
  const someSetting = getSetting('someKey');
  
  return (
    <div>
      <h1>Settings Example</h1>
      <pre>{JSON.stringify(someSetting, null, 2)}</pre>
      {/* Render other settings as needed */}
    </div>
  );
};

// Usage
const App = () => {
  return (
    <SettingsProvider>
      <ExampleComponent />
    </SettingsProvider>
  );
};

export default App;
