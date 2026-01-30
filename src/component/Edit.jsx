import { useEffect, useState } from "react";

function Edit({ note, onSave, onCancel }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(note.text);
  }, [note]);

  return (
    <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5 mt-4">
      <p className="text-xs font-semibold tracking-widest text-indigo-600 mb-3">
        EDIT NOTE
      </p>

      <div className="flex gap-3">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 px-4 py-2 rounded-full border focus:ring-2 focus:ring-indigo-300 outline-none"
        />

        <button
          onClick={() => onSave(value)}
          className="px-5 py-2 rounded-full bg-indigo-600 text-white"
        >
          Save
        </button>

        <button
          onClick={onCancel}
          className="px-5 py-2 rounded-full bg-white border text-slate-600"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Edit;
