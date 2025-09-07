// src/components/MovieList.tsx
import { Movie } from "../types/movie";
import MovieCard from "./MovieCard";

interface Props {
  movies: Movie[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

function MovieList({ movies, onEdit, onDelete }: Props) {
  if (movies.length === 0) {
    return <p>Chưa có phim nào. Hãy thêm phim đầu tiên để bắt đầu quản lý.</p>;
  }

  return (
    <div className="flex flex-wrap gap-4">
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default MovieList;
