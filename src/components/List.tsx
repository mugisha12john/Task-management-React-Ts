import { Trash2 } from "lucide-react";
import { ACTIONS } from "./Main";
import type { ListTodo } from "../interface";
export default function List(props) {
  return (
    <div>
      <section className="mt-4 flex gap-10">
        <div className="flex gap-3">
          <input
            type="checkbox"
            checked={props.completed}
            onChange={() =>
              props.dispatch({
                type: ACTIONS.CHECK_TODO,
                payload: { id: props.id },
              })
            }
          />
          {props.completed ? (
            <p className="text-xl w-96 line-through text-gray-400 wrap-break-word font-mono">
              {props.name}
            </p>
          ) : (
            <p className="text-xl w-96  wrap-break-word font-mono">
              {props.name}
            </p>
          )}
        </div>
        <button
          onClick={() =>
            props.dispatch({
              type: ACTIONS.DELETE_TODO,
              payload: { id: props.id },
            })
          }
          className="cursor-pointer"
        >
          <Trash2 color="#fe2a2a" />
        </button>
      </section>
    </div>
  );
}
