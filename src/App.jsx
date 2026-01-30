import { useEffect, useState } from "react";
import Add from "./component/Add";
import View from "./component/View";
import Edit from "./component/Edit";

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (text) => {
    setNotes([...notes, { id: Date.now(), text }]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const startEdit = (note) => setEditingNote(note);
  const saveEdit = (text) => {
    setNotes(notes.map(n => n.id === editingNote.id ? { ...n, text } : n));
    setEditingNote(null);
  };
  const cancelEdit = () => setEditingNote(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-slate-100 to-indigo-100 flex items-center justify-center">
      <div className="w-[580px] backdrop-blur-md bg-white/80 border border-white/40 rounded-2xl shadow-2xl p-7">
        <h1 className="text-2xl font-bold text-slate-800">
          Notes CRUD
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          Persistent notes using localStorage
        </p>

        <Add onAdd={addNote} />
        <View notes={notes} onEdit={startEdit} onDelete={deleteNote} />

        {editingNote && (
          <Edit
            note={editingNote}
            onSave={saveEdit}
            onCancel={cancelEdit}
          />
        )}
      </div>
    </div>
  );
}

export default App;
