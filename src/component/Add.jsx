import { useState } from "react";

function Add({ onAdd }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    onAdd(input);
    setInput("");
  };

  return (
    <div className="mb-6 bg-white rounded-xl shadow-sm border p-5">
      <p className="text-xs font-semibold tracking-widest text-indigo-500 mb-3">
        CREATE NOTE
      </p>

      <div className="flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write something..."
          className="flex-1 px-4 py-2 rounded-full border focus:ring-2 focus:ring-indigo-300 outline-none"
        />
        <button
          onClick={handleAdd}
          className="px-5 py-2 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default Add;
