import { createFileRoute } from "@tanstack/react-router";
import App from "../App";
import { supabase } from "../utils/supabase";

export const Route = createFileRoute("/")({
  loader: async () => {
    const { data: todos, error } = await supabase.from("todos").select();
    return { todos: todos ?? [], todosError: error?.message ?? null };
  },
  component: Home,
});

function Home() {
  const { todos, todosError } = Route.useLoaderData();

  return (
    <>
      <App />
      <section className="todos" aria-labelledby="todos-title">
        <h2 id="todos-title">Todo list</h2>
        {todosError ? (
          <p>Todos are temporarily unavailable.</p>
        ) : (
          <ul>
            {todos.map((todo) => (
              <li key={todo.id}>{todo.name}</li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
