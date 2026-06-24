import React, { useState } from "react";
import { X } from 'lucide-react';

const App = () => {
  const [title, setTitle] = useState("");
  const [discr, setDiscr] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, discr });
    console.log(copyTask);

    setTask(copyTask);

    setTitle("");
    setDiscr("");
  };
  const deleteNote = (idx) =>{
    const copyNotes = [...task]
    console.log(idx);
    copyNotes.splice(idx,1);
    setTask(copyNotes)
    
  }

  return (
    <div className="bg-gray-700 h-screen lg:flex items-center justify-center ">
      <form
        action=""
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="lg:w-1/2 flex items-center justify-center"
      >
        <div className="bg-gray-500 p-10 rounded-lg flex flex-col items-center  gap-5 text-black-50  w-2/3 ">
          <input
            type="text"
            placeholder="Kaam bol!"
            className="bg-amber-50 h-10 w-full rounded px-5 py-2"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
          <textarea
            name=""
            id=""
            className="bg-amber-50 rounded outline-none h-30 w-full px-5 py-2"
            placeholder="Details kon dalega "
            value={discr}
            onChange={(e) => {
              setDiscr(e.target.value);
            }}
          />

          <button className="bg-gray-200 rounded w-20 active:bg-gray-400 w-full h-10 active:scale-95 ">
            Add Notes
          </button>
        </div>
      </form>
      <div className="  flex flex-wrap    text-black-50  w-full h-1/2 lg:w-1/2 lg:h-full gap-10 pl-10 pr-10  overflow-y-scroll border-t-2 border-gray-200 lg:border-t-0 lg:border-l-2  ">
        <div className=" h-20 w-full flex justify-center items-center  border-b-2 border-gray-200  text-gray-400">
          <h1 className="text-3xl font-bold  ">Your Notes</h1>
        </div>
            
        {task.map(function (elem, idx) {
          return (
            <div key={idx} className="relative bg-[url('https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg')] bg-cover h-90% w-40 h-50 rounded-2xl flex flex-col  items-center ">
              <h2 className=" absolute top-1 right-1 bg-red-500 rounded-full " onClick={() =>{
                deleteNote(idx)
              }}>
                <X />
              </h2>
              <h3 className=" pt-1.5 font-bold leading-tight ">{elem.title}</h3>
              <p className="p-1 text-gray-500">{elem.discr}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
