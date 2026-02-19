import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = pastes
    .filter((paste) => paste.title?.trim() !== "")
    .filter((paste) =>
      paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const handleDelete = (pasteId) => {
    dispatch(removeFromPastes(pasteId));
    toast.success("Paste deleted");
  };

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard");
  };

  const handleShare = (paste) => {
    const text = `${paste.title}\n\n${paste.content}`;
    navigator.clipboard.writeText(text);
    toast.success("Paste copied! Share it anywhere 🚀");
  };

  return (
    <div className="max-w-4xl mx-auto mt-12 px-6">

      {/* Page Heading */}
      <h2 className="text-2xl font-semibold text-slate-800 dark:text-white mb-6">
        Your Pastes
      </h2>

      {/* Search Bar */}
      <input
        type="search"
        placeholder="Search pastes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full mb-8 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 
        bg-white dark:bg-slate-800 
        text-slate-800 dark:text-white
        focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
      />

      {/* Paste List */}
      <div className="flex flex-col gap-6">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              key={paste.id}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 
              rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                {paste.title}
              </h3>

              {paste.content && (
                <p className="text-slate-600 dark:text-slate-300 mt-3 whitespace-pre-wrap line-clamp-4">
                  {paste.content}
                </p>
              )}

              <p className="text-sm text-slate-400 mt-4">
                {new Date(paste.createdAt).toLocaleString()}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mt-5">

                <button
                  onClick={() => navigate(`/?pasteId=${paste?.id}`)}
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm transition-all"
                >
                  Edit
                </button>

                <button
                  onClick={() => navigate(`/pastes/${paste?.id}`)}
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm transition-all"
                >
                  View
                </button>

                <button
                  onClick={() => handleDelete(paste.id)}
                  className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm transition-all"
                >
                  Delete
                </button>

                <button
                  onClick={() => handleCopy(paste.content)}
                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-sm transition-all"
                >
                  Copy
                </button>

                <button
                  onClick={() => handleShare(paste)}
                  className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm transition-all"
                >
                  Share
                </button>

              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              No pastes found.
            </p>
            <p className="text-slate-400 text-sm mt-2">
              Create your first paste to get started 🚀
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Paste;
