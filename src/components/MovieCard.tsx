// src/components/MovieCard.tsx
import { Card, Button } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { Movie } from "../types/movie";

interface Props {
  movie: Movie;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

function MovieCard({ movie, onEdit, onDelete }: Props) {
  return (
    <Card
      title={movie.title}
      extra={<small>{movie.createdAt}</small>}
      style={{ width: 250 }}
      actions={[
        <Button
          type="link"
          icon={<EditOutlined />}
          onClick={() => onEdit(movie.id)}
        >
          Sửa
        </Button>,
        <Button
          danger
          type="link"
          icon={<DeleteOutlined />}
          onClick={() => onDelete(movie.id)}
        >
          Xóa
        </Button>,
      ]}
    />
  );
}

export default MovieCard;
