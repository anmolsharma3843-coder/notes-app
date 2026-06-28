import React, { useEffect, useState } from 'react'
import EditDialogbox from './EditDialogbox';

const NoteInputs = () => {
  const [notes, setnotes] = useState([]);
  const [data, setData] = useState({ title: "", description: "", color: "#ffffff" });
  const [open, setopen] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const fetchnotes = async () => {
      try {
        const res = await fetch("http://localhost:4800/notes/");
        const result = await res.json();
        if (!res.ok) {
          console.log("error in fetching");
          return;
        }
        setnotes(result);
      } catch (error) {
        console.error(error);
      }
    };
    fetchnotes();
  }, []);

  const addnote = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:4800/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      if (!res.ok) {
        console.log("error in posting");
        return;
      }
      setnotes([...notes, result]);
      setData({ title: "", description: "", color: "#ffffff"})
    } catch (error) {
      console.error(error);
    }
  };

  const deletenote = async (id) => {
    try {
      const res = await fetch(`http://localhost:4800/notes/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        console.log("fetch error");
        return;
      }
      setnotes((prev) => prev.filter((note) => note._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const startEdit = (note) => {
    setopen(true);
    setEditId(note._id);
  };

  return (
    <>
      {/* Add Note Form */}
      <div className="flex flex-col items-center bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-md max-w-lg md:w-lg  mx-auto mt-6">
        <h1 className="font-bold text-2xl mb-4 text-green-900 dark:text-green-400">Add a Note</h1>
        <form className="flex flex-col gap-4 w-full" onSubmit={addnote}>
          <label className="flex flex-col">
            <span className="font-medium mb-1 dark:text-gray-200">Title</span>
            <input
              type="text"
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              required
              className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 dark:bg-gray-700 dark:text-white"
            />
          </label>

          <label className="flex flex-col">
            <span className="font-medium mb-1 dark:text-gray-200">Description</span>
            <textarea
              rows={4}
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              required
              maxLength={600}
              className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 dark:bg-gray-700 dark:text-white"
            />
          </label>

          <label className="flex flex-col">
            <span className="font-medium mb-1 dark:text-gray-200">Color</span>
            <input
              type="color"
              value={data.color}
              onChange={(e) => setData({ ...data, color: e.target.value })}
              required
              className="h-10 w-20 border border-gray-300 dark:border-gray-600 rounded cursor-pointer"
            />
          </label>
          <button
            type="submit"
            className="bg-green-700 text-white py-2 rounded hover:bg-green-800 transition"
          >
            Add Note
          </button>
        </form>
      </div>

      {/* Notes List */}
      <h1 className="font-bold text-center text-2xl mt-8 dark:text-gray-200">Your Notes</h1>
      <div className="flex flex-wrap gap-4 justify-center mt-4">
        {notes.map((item) => (
          <div
            key={item._id}
            style={{ backgroundColor: item.color }}
            className="flex flex-col p-4 rounded-lg shadow-md w-80 text-gray-900 dark:text-gray-100 hover:shadow-lg transition group dark:bg-gray-700"
          >
            <h2 className="font-bold text-xl text-center mb-2">{item.title}</h2>
            <p className="mb-3">{item.description}</p>

            {/* Buttons at the end */}
            <div className="flex justify-between mt-auto opacity-0 group-hover:opacity-100 transition">
              <button
                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                onClick={() => startEdit(item)}
              >
                Edit
              </button>
              <button
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                onClick={() => deletenote(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Dialog */}
      {open && (
        <EditDialogbox
          id={editId}
          note={notes.find((n) => n._id === editId)}
          onClose={() => setopen(false)}
          onUpdate={(updatedNote) => {
            setnotes((prev) =>
              prev.map((note) => (note._id === updatedNote._id ? updatedNote : note))
            );
          }}
        />
      )}
    </>
  );
};

export default NoteInputs;
