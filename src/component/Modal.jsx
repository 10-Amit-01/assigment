import { useState } from "react";

export default function Modal({ onSubmit, closeModal }) {
  const [text, setText] = useState("");

  return (
    <div className="h-50 w-60 bg-gray-700 rounded p-3">
      <p>Enter Task</p>
      <input
        className="w-full bg-gray-400 rounded p-2 my-4"
        placeholder="Enter Title"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
        }}
      />
      <div className="flex justify-between items-center">
        <button
          onClick={() => {
            closeModal();
            onSubmit(text);
          }}
        >
          Add
        </button>
        <button onClick={closeModal}>cancel</button>
      </div>
    </div>
  );
}
