// src/components/MovieForm.tsx
import { useState } from "react";
import { Input, Button } from "antd";

interface Props {
  onAdd: (title: string) => void;
}

function MovieForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (title.trim()) {
      onAdd(title);
      setTitle("");
    }
  };

  return (
    <div className="flex gap-2 mb-4">
      <Input
        placeholder="Nhập tên phim"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Button type="primary" onClick={handleAdd} disabled={!title.trim()}>
        + Thêm phim
      </Button>
    </div>
  );
}

export default MovieForm;
