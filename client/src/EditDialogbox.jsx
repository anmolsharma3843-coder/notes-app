import React, { useState, useEffect } from 'react';

const EditDialogbox = ({ id, note, onClose, onUpdate }) => {
  const [data, setData] = useState({ title: "", description: "", color: "#ffffff" });

  useEffect(() => {
    if (note) {
      setData({
        title: note.title,
        description: note.description,
        color: note.color
      });
    }
  }, [note]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:4800/notes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!res.ok) {
        console.log("fetch error");
        return;
      }

      const updated = await res.json();
      onUpdate(updated);
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center">
      <form
        className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-96 space-y-4 text-gray-900 dark:text-gray-100"
        onSubmit={handleSubmit}
      >
        <h2 className="text-xl font-bold text-center">Edit Note</h2>

        <label className="flex flex-col">
          <span className="font-medium mb-1">Title</span>
          <input
            type="text"
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 
                       focus:outline-none focus:ring-2 focus:ring-green-600 
                       dark:bg-gray-700 dark:text-white"
          />
        </label>

        <label className="flex flex-col">
          <span className="font-medium mb-1">Description</span>
          <textarea
            rows={4}
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 
                       focus:outline-none focus:ring-2 focus:ring-green-600 
                       dark:bg-gray-700 dark:text-white"
          />
        </label>

        <label className="flex flex-col">
          <span className="font-medium mb-1">Color</span>
          <input
            type="color"
            value={data.color}
            onChange={(e) => setData({ ...data, color: e.target.value })}
            className="h-10 w-20 border border-gray-300 dark:border-gray-600 rounded cursor-pointer"
          />
        </label>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditDialogbox;
