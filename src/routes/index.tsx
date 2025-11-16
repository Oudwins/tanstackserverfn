import { createFileRoute } from "@tanstack/react-router";
import { createServerFn, useServerFn } from "@tanstack/react-start";
import { useState } from "react";

export const Route = createFileRoute("/")({ component: App });

const fnServer = createServerFn({
  method: "POST",
}).handler(async () => {
  return {
    message: "Hello, world!",
  };
});

function App() {
  const [message, setMessage] = useState("");
  const fn = useServerFn(fnServer);

  return (
    <div>
      <button onClick={() => fn({}).then((res) => setMessage(res.message))}>
        Click me
      </button>
      <p>{message}</p>
    </div>
  );
}
