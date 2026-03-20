import { useState } from "react";
import "./index.css";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [dark, setDark] = useState(false);

  const AddTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, input]);
    setInput("");
  };

  const DeleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className={dark ? "app dark" : "app"}>

      <button className="theme-btn" onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="container">

        {/* LEFT SIDE */}
        <div className="card">
          <h1>Smart Task Manager</h1>

          <div className="task-input">
            <input
              type="text"
              placeholder="Enter a new task..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={AddTask}>Add Task</button>
          </div>

          <div className="stats">
            Total Tasks: <strong>{tasks.length}</strong>
          </div>

          <ul className="task-list">
            {tasks.map((task, index) => (
              <li key={index}>
                {task}
                <button onClick={() => DeleteTask(index)}>✖</button>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="image-box">
          <img src='https://thumbs.dreamstime.com/b/set-business-people-many-arms-doing-multiple-tasks-same-time-office-worker-multitasking-skills-effective-time-258684181.jpg' alt="Tasks" />
        </div>

      </div>
    </div>
  );
}

export default App;