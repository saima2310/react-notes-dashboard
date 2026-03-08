import NoteInput from "./components/NoteInput";
import NotesList from "./components/NotesList";
import './index.css';

function App() {

  return (
    <div style={{ padding: "20px" }}>

      <h1>Notes Dashboard</h1>

      <NoteInput />

      <NotesList />

    </div>
  );
}

export default App;