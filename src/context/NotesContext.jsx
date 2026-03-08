import { createContext, useState, useEffect } from "react";

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {

  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (noteText) => {
    const newNote = {
      id: Date.now(),
      text: noteText
    };

    setNotes([...notes, newNote]);
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        addNote,
        selectedNote,
        setSelectedNote
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};