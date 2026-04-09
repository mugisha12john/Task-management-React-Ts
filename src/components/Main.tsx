import List from "./List";
import React, { useReducer, useState } from "react";
import type { Todo, Action } from "../interface";
import { ACTIONS } from "../interface";
function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case ACTIONS.ADD_TODO:
      return [...state, addTodo(action.payload.name)];
    case ACTIONS.CHECK_TODO:
      return state.map((data) => {
        if (data.id === action.payload.id) {
          return { id: data.id, name: data.name, completed: !data.completed };
        } else {
          return data;
        }
      });
    case ACTIONS.DELETE_TODO:
      return state.filter((data) => data.id !== action.payload.id);
    default:
      return state;
  }
}

function addTodo(name: string) {
  return { id: Date.now(), name, completed: false };
}
export default function Main() {
  const [todo, dispatch] = useReducer(reducer, [] as Todo[]);
  const [inputTodo, setInputTodo] = useState<string>("");
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const inputValue = inputTodo ?? "".trim();
    if (!inputValue) return alert("Please Enter your task details");
    dispatch({
      type: ACTIONS.ADD_TODO,
      payload: { name: inputTodo ?? "" },
    });
    setInputTodo("");
  }
  return (
    <div>
      <main className="flex justify-center items-center mt-10">
        <form
          className="shadow-xl/20 w-1/3 border rounded-full   p-2  flex justify-center items-center"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Add todo..."
            onChange={(e) => setInputTodo(e.currentTarget.value)}
            className="placeholder:text-black h-10 m-2 w-full outline-0 "
            value={inputTodo}
          />
          <button
            type="submit"
            className="bg-[#009097] w-10 h-10 ml-auto cursor-pointer  text-white rounded-full font-bold text-3xl "
          >
            +
          </button>
        </form>
      </main>
      <section className="flex justify-center flex-col items-center">
        {todo &&
          todo.map((item, i) => {
            return (
              <List
                key={i}
                id={item.id}
                name={item.name}
                completed={item.completed}
                dispatch={dispatch}
              />
            );
          })}
      </section>
    </div>
  );
}
