function Delete({ id, onDelete }) {
  return (
    <button
      onClick={() => onDelete(id)}
      className="px-4 py-1 text-xs rounded-full bg-slate-800 text-white hover:bg-slate-900"
    >
      Delete
    </button>
  );
}

export default Delete;
