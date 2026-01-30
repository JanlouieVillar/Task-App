import Delete from "./Delete";

function View({ notes, onEdit, onDelete }) {
  return (
    <div className="mb-6 bg-white rounded-xl shadow-sm border p-5">
      <p className="text-xs font-semibold tracking-widest text-indigo-500 mb-3">
        NOTES
      </p>

      {notes.length === 0 ? (
        <p className="text-center text-slate-400 py-6">
          No notes yet 
        </p>
      ) : (
        notes.map(note => (
          <div
            key={note.id}
            className="flex justify-between items-center bg-slate-50 rounded-lg px-4 py-3 mb-2"
          >
            <span className="text-sm text-slate-700">
              {note.text}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => onEdit(note)}
                className="px-4 py-1 text-xs rounded-full border border-indigo-500 text-indigo-600 hover:bg-indigo-50"
              >
                Edit
              </button>
              <Delete id={note.id} onDelete={onDelete} />
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default View;
