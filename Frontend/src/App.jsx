import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000";

function App() {
  const [todo, settodo] = useState([]);
  const [form, setForm] = useState({ id: "", task: "", dueat: "" });
  const [message, setMessage] = useState("");

  // Toast message handler
  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2500);
  };

  // Fetch data
  async function GetData() {
    try {
      const res = await axios.get(`${API}/show_task`);
      settodo(res.data || []);
    } catch (err) {
      showMessage(" Failed to fetch Task");
    }
  }

  // Add or update
  async function HandleSubmit(e) {
    e.preventDefault();
    const { id, task, dueat } = form;
    const createdat = new Date().toLocaleString();
    if (!task || !createdat || !dueat) return showMessage("⚠ Fill all fields");

    try {
      if (id) {
        await axios.put(`${API}/update_task/${id}`, { task, createdat, dueat });
        showMessage(" Task updated");
      } else {
        await axios.post(`${API}/add_task`, { task, createdat, dueat });
        showMessage(" Task added");
      }
      setForm({ id: "", task: "", dueat: "" });
      await GetData();
    } catch (err) {
      showMessage(" Action failed");
    }
  }

  // Delete
  async function Deleteback(id) {
    if (!window.confirm("Delete this back?")) return;
    try {
      await axios.delete(`${API}/delete_task/${id}`);
      showMessage(" Task deleted");
      await GetData();
    } catch {
      showMessage(" Delete failed");
    }
  }

  useEffect(() => {
    GetData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-indigo-200 flex flex-col items-center p-8">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          Todo App
        </h2>

        {message && (
          <div className="bg-green-100 border border-green-400 text-green-800 px-4 py-2 mb-4 text-center rounded-lg animate-fade-in">
            {message}
          </div>
        )}

        <form
          onSubmit={HandleSubmit}
          className="flex gap-4 align-items center mb-8"
        >
          <input
            type="text"
            placeholder="Enter the Task here"
            value={form.task}
            onChange={(e) => setForm({ ...form, task: e.target.value })}
            className="p-2 border rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="date"
            value={form.dueat}
            onChange={(e) => setForm({ ...form, dueat: e.target.value })}
            className="p-2 border rounded-lg w-32 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="createdatmit"
            className={`px-4 py-2 rounded-lg text-white transition ${form.id
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-indigo-600 hover:bg-indigo-700"
              }`}
          >
            {form.id ? "Update Task" : "Add Task"}
          </button>
          <button
            type="button"
            onClick={() => setForm({ id: "", task: "", dueat: "" })}
            className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
          >
            Clear
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Task</th>
                <th className="p-3">Created At</th>
                <th className="p-3">Due At</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {todo.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    No Tasks Found
                  </td>
                </tr>
              ) : (
                todo.map((s) => (
                  <tr
                    key={s.id}
                    className={`border-b hover:bg-indigo-50 transition ${form.id === s.id ? "bg-indigo-100" : ""
                      }`}
                  >
                    <td className="p-3">{s.id}</td>
                    <td className="p-3">{s.task}</td>
                    <td className="p-3">{s.createdat}</td>
                    <td className="p-3">{s.dueat}</td>
                    <td className="p-3 flex gap-2 justify-center">
                      <button
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition"
                        onClick={() => setForm(s)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                        onClick={() => Deleteback(s.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;