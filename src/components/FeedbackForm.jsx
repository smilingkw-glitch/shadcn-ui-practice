import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: "", email: "", feedback: "" });
  const [list, setList] = useState([]);

  const submit = () => {
    if (!form.name || !form.email || !form.feedback) return;
    setList([...list, form]);
    setForm({ name: "", email: "", feedback: "" });
  };

  return (
    <Card className="max-w-md mx-auto mt-6">
      <CardContent className="space-y-3 p-4">
        <Input placeholder="Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Textarea placeholder="Feedback" value={form.feedback}
          onChange={(e) => setForm({ ...form, feedback: e.target.value })} />
        <Button onClick={submit}>Submit</Button>

        {list.map((item, i) => (
          <div key={i} className="border p-2 rounded">
            <p><b>{item.name}</b> ({item.email})</p>
            <p>{item.feedback}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
