// FishingNotesContext.js
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const FishingNotesContext = createContext();

export const FishingNotesProvider = ({ children }) => {
  const [fishingNotes, setFishingNotes] = useState([]);

  useEffect(() => {
    const loadFishingNotes = async () => {
      try {
        const storedNotes = await AsyncStorage.getItem('fishingNotes');
        if (storedNotes) {
          setFishingNotes(JSON.parse(storedNotes));
          console.log('Loaded fishing notes:', JSON.parse(storedNotes));
        } else {
          console.log('No fishing notes found in storage');
        }
      } catch (error) {
        console.error('Failed to load fishing notes from storage:', error);
      }
    };
    loadFishingNotes();
  }, []);

  useEffect(() => {
    const saveFishingNotes = async () => {
      try {
        await AsyncStorage.setItem('fishingNotes', JSON.stringify(fishingNotes));
        console.log('Saved fishing notes:', fishingNotes);
      } catch (error) {
        console.error('Failed to save fishing notes to storage:', error);
      }
    };
    saveFishingNotes();
  }, [fishingNotes]);

  const addFishingNote = (date, gear, catchType, quantity, location) => {
    console.log('Adding fishing note:', { date, gear, catchType, quantity, location });
    if (!date || !gear || !catchType || !quantity || !location) {
      console.log('Validation failed: Missing required fields');
      return false;
    }
    const newNote = {
      id: Date.now().toString(),
      date,
      gear,
      catchType,
      quantity: parseInt(quantity, 10), 
      location,
    };
    setFishingNotes([...fishingNotes, newNote]);
    return true;
  };

  const editFishingNote = (id, date, gear, catchType, quantity, location) => {
    console.log('Editing fishing note with id', id, { date, gear, catchType, quantity, location });
    if (!date || !gear || !catchType || !quantity || !location) {
      console.log('Validation failed: Missing required fields');
      return false;
    }
    const updatedNotes = fishingNotes.map((note) =>
      note.id === id ? { ...note, date, gear, catchType, quantity: parseInt(quantity, 10), location } : note
    );
    setFishingNotes(updatedNotes);
    return true;
  };

  const deleteFishingNote = (id) => {
    console.log('Deleting fishing note with id', id);
    const updatedNotes = fishingNotes.filter((note) => note.id !== id);
    setFishingNotes(updatedNotes);
  };

  const getCatchStatistics = () => {
    return fishingNotes.reduce((total, note) => total + note.quantity, 0);
  };

  return (
    <FishingNotesContext.Provider value={{ fishingNotes, addFishingNote, editFishingNote, deleteFishingNote, getCatchStatistics }}>
      {children}
    </FishingNotesContext.Provider>
  );
};