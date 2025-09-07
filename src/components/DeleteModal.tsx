// src/components/DeleteModal.tsx
import { Modal } from "antd";

interface Props {
  visible: boolean;
  movieTitle: string;
  onOk: () => void;
  onCancel: () => void;
}

function DeleteModal({ visible, movieTitle, onOk, onCancel }: Props) {
  return (
    <Modal
      open={visible}
      title="Xác nhận xóa phim"
      onOk={onOk}
      onCancel={onCancel}
      okText="Xóa phim"
      okButtonProps={{ danger: true }}
      cancelText="Hủy"
    >
      <p>Bạn có chắc chắn muốn xóa phim "{movieTitle}" không?</p>
      <small>Hành động này không thể hoàn tác.</small>
    </Modal>
  );
}

export default DeleteModal;
