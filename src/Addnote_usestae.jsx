import React, { useState } from 'react'

const Addnote_usestate = () => {

  const [title , setTitle] = useState("")
  const [details , setDetails] = useState("")
  const [tasks , setTasks] = useState([])
  const [darkMode, setDarkMode] = useState(false)

  const toggleTheme = () => {
    setDarkMode(prev => !prev)
  }

  const submitHandler = (e) =>{
    e.preventDefault();
    if(!title.trim() || !details.trim()) return;

    setTasks([...tasks, {title, details}])
    setTitle("");
    setDetails("");
  }

  const dltnote = (idx) => {
    setTasks(tasks.filter((_, i) => i !== idx))
  }

  return (
    <>
      <h1 className={`text-center font-extrabold py-8 text-5xl tracking-wide transition-all duration-500
        ${darkMode 
          ? "text-white" 
          : "bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
        }`}
      >
        My Notes App
      </h1>

      <div className={`min-h-screen transition-all duration-500 flex justify-center items-start p-6
        ${darkMode 
          ? "bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white" 
          : "bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-black"
        }`}
      >

        <div className="flex flex-col md:flex-row rounded-xl gap-12 w-full max-w-7xl">

          {/* FORM SECTION */}
          <div className="md:w-1/2 w-full">

            <form 
              onSubmit={submitHandler}
              className={`relative flex flex-col gap-6 p-10 rounded-3xl shadow-2xl border transition-all duration-500
                ${darkMode 
                  ? "bg-gray-800 border-gray-700 text-white" 
                  : "bg-white/60 backdrop-blur-xl border-white/40"
                }`}
            >

              <button 
                type="button"
                onClick={toggleTheme}
                className="absolute top-6 right-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-2 px-5 rounded-xl shadow-md hover:scale-110 transition duration-300"
              >
               {darkMode ? "Light Mode" : "Dark Mode"}
              </button>

              <div className="space-y-3 mt-8">
                <label className="text-lg font-semibold">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="Enter note title"
                  value={title}
                  onChange={(e)=>setTitle(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl outline-none transition duration-300
                    ${darkMode
                      ? "bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-purple-500"
                      : "bg-white border border-slate-300 focus:ring-4 focus:ring-indigo-200"
                    }`}
                />
              </div>

              <div className="space-y-3">
                <label className="text-lg font-semibold">
                  Details
                </label>
                <textarea 
                  rows={6}
                  placeholder="Write details..."
                  value={details}
                  onChange={(e)=>setDetails(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl outline-none transition duration-300 resize-none
                    ${darkMode
                      ? "bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-purple-500"
                      : "bg-white border border-slate-300 focus:ring-4 focus:ring-indigo-200"
                    }`}
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 text-lg tracking-wide"
              >
                Add Note
              </button>

            </form>
          </div>

          {/* NOTES SECTION */}
          <div className={`md:w-1/2 w-full rounded-3xl shadow-2xl p-8 h-[650px] overflow-y-auto border transition-all duration-500
            ${darkMode 
              ? "bg-gray-900 border-gray-700" 
              : "bg-white/70 backdrop-blur-xl border-white/40"
            }`}
          >

            <h2 className="text-3xl font-bold mb-8 border-b pb-4">
              Your Notes
            </h2>

            {tasks.length === 0 && (
              <p className="text-center mt-20 text-lg opacity-70">
                ✨ No notes yet. Add your first one!
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

              {tasks.map((elem, idx) => (
                <div 
                  key={idx} 
                  className={`relative p-6 rounded-2xl shadow-xl transition-all duration-500 flex flex-col justify-between
                    ${darkMode 
                      ? "bg-gray-700 text-white hover:bg-gray-600" 
                      : "bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white"
                    }`}
                >

                  <button
                    onClick={()=>dltnote(idx)}
                    className="absolute top-3 right-3 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold hover:bg-red-500 hover:text-white transition duration-300"
                  >
                    ✕
                  </button>

                  <div >
                    <h3 className="text-xl font-bold mb-3 break-words">
                      {elem.title}
                    </h3>

                    <p className="text-sm opacity-90 break-words leading-relaxed">
                      {elem.details}
                    </p>
                  </div>

                  <span className="text-xs mt-6 opacity-70">
                    Note #{idx + 1}
                  </span>

                </div>
              ))}

            </div>

          </div>

        </div>
      </div>
    </>
  )
}

export default Addnote_usestate;