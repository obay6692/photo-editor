import React, { useState, useEffect } from 'react';

// Custom hook to manage local storage with expiration
const useLocalStorage = (key, initialValue, expireAfter = 2) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      if (item) {
        const parsedItem = JSON.parse(item);
        if (isValid(parsedItem.time)) {
          return parsedItem.value;
        }
      }
      return initialValue;
    } catch (error) {
      console.error("Error reading localStorage", error);
      return initialValue;
    }
  });

  // Check if the cache has expired
  const isValid = (time) => {
    const days = (new Date().getTime() - new Date(time).getTime()) / (1000 * 60 * 60 * 24);
    return days < expireAfter;
  };

  // Set value to localStorage
  const setLocalStorage = (value) => {
    try {
      const data = { value, time: new Date().getTime() };
      localStorage.setItem(key, JSON.stringify(data));
      setStoredValue(value);
    } catch (error) {
      console.error("Error setting localStorage", error);
    }
  };

  return [storedValue, setLocalStorage];
};

// Main component
const LocalStorageComponent = () => {
  const [storedValue, setStoredValue] = useLocalStorage('myKey', 'defaultValue');
  const [inputValue, setInputValue] = useState(storedValue);

  useEffect(() => {
    console.log("Stored value:", storedValue);  // Log the stored value
  }, [storedValue]);

  const handleSave = () => {
    setStoredValue(inputValue); // Store the new value in localStorage
  };

  return (
    <div>
      <h1>LocalStorage Management</h1>
      <p>Stored Value: {storedValue}</p>
      
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      
      <button onClick={handleSave}>Save New Value</button>
    </div>
  );
};

export default LocalStorageComponent;
