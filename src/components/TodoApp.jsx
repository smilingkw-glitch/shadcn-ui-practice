import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export default function TodoApp() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!text) return;
    setTodos([...todos, { text, done: false }]);
    setText("");
  };

  return (
    <Card className="max-w-md mx-auto mt-6">
      <CardContent className="space-y-3 p-4">
        <div className="flex gap-2">
          <Input value={text} onChange={(e) => setText(e.target.value)} />
          <Button onClick={addTodo}>Add</Button>
        </div>

        {todos.map((t, i) => (
          <div key={i} className="flex items-center gap-2">
            <Checkbox
              checked={t.done}
              onCheckedChange={() =>
                setTodos(todos.map((item, idx) =>
                  idx === i ? { ...item, done: !item.done } : item
                ))
              }
            />
            <span className={t.done ? "line-through" : ""}>{t.text}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
