import React from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p.id === id);

  if (!paste) {
    return (
      <div className="max-w-3xl mx-auto mt-16 px-6 text-center">
        <h2 className="text-xl font-semibold text-red-500">
          Paste not found
        </h2>
        <button
          onClick={() => navigate("/pastes")}
          className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `${paste.title}\n\n${paste.content}`
    );
    toast.success("Paste copied to clipboard 🚀");
  };

  return (
    <div className="flex justify-center px-4 mt-12">
      <div className="w-full max-w-3xl bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-8 border border-slate-200 dark:border-slate-700 transition-all">

        {/* Title */}
        <h1 className="text-3xl font-semibold text-slate-800 dark:text-white mb-4">
          {paste.title}
        </h1>

        {/* Date */}
        <p className="text-sm text-slate-400 mb-6">
          {new Date(paste.createdAt).toLocaleString()}
        </p>

        {/* Content */}
        <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed border border-slate-200 dark:border-slate-700">
          {paste.content}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">

          <button
            onClick={() => navigate("/pastes")}
            className="px-5 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 
            text-slate-800 dark:text-white hover:opacity-80 transition-all"
          >
            Back
          </button>

          <button
            onClick={handleCopy}
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 
            text-white transition-all"
          >
            Copy
          </button>

        </div>

      </div>
    </div>
  );
};

export default ViewPaste;
