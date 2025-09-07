// src/App.tsx
import { useEffect, useState } from "react";
import { Layout, Typography } from "antd";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import EditModal from "./components/EditModal";
import DeleteModal from "./components/DeleteModal";
import { Movie } from "./types/movie";

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  // Load từ localStorage
  useEffect(() => {
    const saved = localStorage.getItem("movies");
    if (saved) setMovies(JSON.parse(saved));
  }, []);

  // Lưu vào localStorage
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  // Thêm phim
  const addMovie = (title: string) => {
    const newMovie: Movie = {
      id: Date.now(),
      title,
      createdAt: new Date().toLocaleString(),
    };
    setMovies([...movies, newMovie]);
  };

  // Sửa phim
  const handleEdit = (id: number) => setEditId(id);
  const confirmEdit = (newTitle: string) => {
    setMovies(
      movies.map((m) => (m.id === editId ? { ...m, title: newTitle } : m))
    );
    setEditId(null);
  };

  // Xóa phim
  const handleDelete = (id: number) => setDeleteId(id);
  const confirmDelete = () => {
    setMovies(movies.filter((m) => m.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ background: "#6b46c1" }}>
        <Title style={{ color: "white", margin: 0 }} level={3}>
          🎬 Quản lý phim ({movies.length})
        </Title>
      </Header>

      <Content style={{ padding: "20px" }}>
        <MovieForm onAdd={addMovie} />
        <MovieList movies={movies} onEdit={handleEdit} onDelete={handleDelete} />

        {/* Modal sửa */}
        {editId && (
          <EditModal
            visible={true}
            oldTitle={movies.find((m) => m.id === editId)?.title || ""}
            onOk={confirmEdit}
            onCancel={() => setEditId(null)}
          />
        )}

        {/* Modal xóa */}
        {deleteId && (
          <DeleteModal
            visible={true}
            movieTitle={movies.find((m) => m.id === deleteId)?.title || ""}
            onOk={confirmDelete}
            onCancel={() => setDeleteId(null)}
          />
        )}
      </Content>
    </Layout>
  );
}

export default App;
