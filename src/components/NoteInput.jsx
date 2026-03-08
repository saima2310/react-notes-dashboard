import { useContext, useState, useRef, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";

function NoteInput() {

  const { addNote } = useContext(NotesContext);

  const [note, setNote] = useState("");

  const inputRef = useRef(null);

  // Auto focus input when page loads
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {

    if (!note.trim()) return;

    addNote(note);
    setNote("");
    inputRef.current.focus();
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Write a note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={handleAdd}>
        Add Note
      </button>
    </div>
  );
}

export default NoteInput;