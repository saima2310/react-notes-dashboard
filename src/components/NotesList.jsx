import { useContext, useMemo } from "react";
import { NotesContext } from "../context/NotesContext";

function NotesList() {

  const { notes, selectedNote, setSelectedNote } = useContext(NotesContext);

  // total notes count using useMemo
  const totalNotes = useMemo(() => {
    return notes.length;
  }, [notes]);

  return (
    <div>

      <h3>Total Notes: {totalNotes}</h3>

      <ul>
        {notes.map((note) => (
          <li
            key={note.id}
            onClick={() => setSelectedNote(note.id)}
            style={{
              cursor: "pointer",
              padding: "8px",
              background: selectedNote === note.id ? "#d3d3d3" : "white"
            }}
          >
            {note.text}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default NotesList;