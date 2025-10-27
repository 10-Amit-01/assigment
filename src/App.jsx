import { useState } from "react";

import "./App.css";
import Task from "./component/task";
import Modal from "./component/Modal";

function App() {
  const [todoList, setTodoList] = useState([]);
  const [modal, setModal] = useState(false);

  function addTask(task) {
    setTodoList((prevList) => {
      return [...prevList, task];
    });
  }

  return (
    <>
      {modal && (
        <Modal
          onSubmit={addTask}
          closeModal={() => {
            setModal(false);
          }}
        />
      )}
      <h1 className="mb-5">Todo List</h1>
      <button
        onClick={() => {
          setModal(true);
        }}
      >
        Add New Task
      </button>
      <div className="m-3">
        {todoList && todoList.map((task) => <Task key={task} title={task} />)}
      </div>
      {todoList.length === 0 && <p>No Task</p>}
    </>
  );
}

export default App;
