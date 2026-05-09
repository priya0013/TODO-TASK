import { useState } from "react";

function Dashboard() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {

    if(task.trim() === ""){
      return;
    }

    setTasks([
      ...tasks,
      {
        text: task,
        completed: false
      }
    ]);

    setTask("");
  };

  const deleteTask = (indexToDelete) => {

    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    );

    setTasks(updatedTasks);
  };

  const toggleTask = (indexToToggle) => {

    const updatedTasks = tasks.map((item, index) => {

      if(index === indexToToggle){

        return {
          ...item,
          completed: !item.completed
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  };

  return (

    <div className="min-h-screen bg-slate-900 flex justify-center items-center">

      <div className="bg-slate-800 p-8 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Todo App
        </h1>

        <div className="flex gap-2 mb-6">

          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
            className="flex-1 p-3 rounded-lg bg-slate-700 text-white outline-none"
          />

          <button
            onClick={addTask}
            className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg text-white"
          >
            Add
          </button>

        </div>

        <ul className="space-y-3">

          {tasks.map((item, index) => (

            <li
              key={index}
              className="bg-slate-700 p-3 rounded-lg flex justify-between items-center"
            >

              <span
                className={`text-white ${
                  item.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {item.text}
              </span>

              <div className="flex gap-2">

                <button
                  onClick={() => toggleTask(index)}
                  className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white"
                >
                  ✓
                </button>

                <button
                  onClick={() => deleteTask(index)}
                  className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white"
                >
                  X
                </button>

              </div>

            </li>

          ))}

        </ul>

      </div>

    </div>

  );
}

export default Dashboard;