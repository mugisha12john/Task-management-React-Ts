import List from "./List";
import { useReducer, useState } from "react";
import type { Todo } from "../interface";

const ACTIONS = {
  ADD_TODO: "add",
  DELETE_TOOD: "delete",
  CHECK_TODO: "check",
};

function reducer(state: Todo[], action) {
  switch (action.type) {
    case ACTIONS.ADD_TODO:
      return [...state, addTodo(action.payload.name)];
  }
}

function addTodo(name: string) {
  return { id: Date.now(), name, completed: false };
}
export default function Main() {
  const [todo, dispatch] = useReducer(reducer, [] as Todo[]);
  const [inputTodo, setInputTodo] = useState<string>();
  return (
    <div>
      <main className="flex justify-center items-center mt-10">
        <form className="shadow-xl/30 w-1/3 border rounded-full  flex justify-center items-center">
          <input
            type="text"
            placeholder="Add todo..."
            onChange={(e) => setInputTodo(e.currentTarget.value)}
            className="placeholder:text-black h-10 m-2 w-full outline-0"
          />
          <button
            onClick={(e) => {
              e.preventDefault();
              dispatch({
                type: ACTIONS.ADD_TODO,
                payload: { name: inputTodo },
              });
            }}
            className="bg-[#009097] w-10 h-10 ml-auto cursor-pointer  text-white rounded-full font-bold text-3xl "
          >
            +
          </button>
        </form>
      </main>
      <section className="flex justify-center flex-col items-center">
        {todo &&
          todo?.map((item) => {
            return (
              <List key={item.id}  name={item.name} completed={item.completed} />
            );
          })}
      </section>
    </div>
  );
}
