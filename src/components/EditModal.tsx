// src/components/EditModal.tsx
import { Modal, Input } from "antd";
import { useState, useEffect } from "react";

interface Props {
  visible: boolean;
  oldTitle: string;
  onOk: (newTitle: string) => void;
  onCancel: () => void;
}

function EditModal({ visible, oldTitle, onOk, onCancel }: Props) {
  const [title, setTitle] = useState(oldTitle);

  useEffect(() => {
    setTitle(oldTitle);
  }, [oldTitle]);

  return (
    <Modal
      open={visible}
      title="Chỉnh sửa phim"
      onOk={() => onOk(title)}
      onCancel={onCancel}
      okText="Lưu"
      cancelText="Hủy"
    >
      <Input value={title} onChange={(e) => setTitle(e.target.value)} />
    </Modal>
  );
}

export default EditModal;
