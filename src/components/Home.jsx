import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { addToPastes, updateToPastes } from '../redux/pasteSlice'
import toast from "react-hot-toast";

const Home = () => {
  const [title, setTitle] = useState('')
  const [value, setValue] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()

  const pasteId = searchParams.get('pasteId')
  
  const dispatch = useDispatch();

  const allPastes= useSelector((state)=> state.paste.pastes);

   useEffect(() => {
  if (pasteId) {
    const paste = allPastes.find((p) => p.id === pasteId);
    if (paste) {
      setTitle(paste.title);
      setValue(paste.content);
    }
  }
}, [pasteId, allPastes]);


  function createPaste() {
      const paste = {
        title: title,
        content: value,
        id: pasteId ||
          Date.now().toString(36),
        createdAt:new Date().toISOString(),
      }


      if(pasteId) {
        dispatch(updateToPastes(paste));
        toast.success("Paste updated successfully 🎉");
      }
      else {
         dispatch(addToPastes(paste));
          toast.success("Paste created successfully 🚀");
      }

      // After creation or updation,
    
      setTitle('');
      setValue('');
      setSearchParams({});
  }

 return (
  <div className="flex justify-center px-4 mt-10">
    <div className="w-full max-w-3xl bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-8 border border-slate-200 dark:border-slate-700 transition-all">

      {/* Heading */}
      <h2 className="text-2xl font-semibold text-slate-800 dark:text-white mb-6">
        {pasteId ? "Edit Your Paste" : "Create a New Paste"}
      </h2>

      {/* Title Input */}
      <input
        type="text"
        placeholder="Enter title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full mb-4 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 
        bg-slate-50 dark:bg-slate-900 
        text-slate-800 dark:text-white 
        focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
      />

      {/* Textarea */}
      <textarea
        placeholder="Write your paste content here..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={10}
        className="w-full mb-6 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 
        bg-slate-50 dark:bg-slate-900 
        text-slate-800 dark:text-white 
        focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
      />

      {/* Button */}
      <button
        onClick={createPaste}
        className="w-full py-3 rounded-xl font-medium text-white 
        bg-indigo-600 hover:bg-indigo-700 
        active:scale-95 transition-all duration-200 shadow-md"
      >
        {pasteId ? "Update Paste" : "Create Paste"}
      </button>

    </div>
  </div>
)

}

export default Home
