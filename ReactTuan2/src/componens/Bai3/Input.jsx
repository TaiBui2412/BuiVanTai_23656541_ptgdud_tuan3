import { useState } from "react";

export default function Input() {
  const [temp, setTemp] = useState({
    name: "Vui lòng nhập vào ô bên trên",
    email: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTemp({ ...temp, [name]: value });
  };

  return (
    <div>
      <form
        style={{
          display: "flex", // Kích hoạt Flexbox
          flexDirection: "column", // Xếp các phần tử theo hàng dọc
          alignItems: "center", // Căn giữa các phần tử theo chiều ngang
          gap: "10px", // Khoảng cách giữa các dòng
          marginTop: "50px",
        }}
      >
        <input
          type="text"
          placeholder="Tên"
          onChange={handleChange}
          name="name"
        />
        <input
          type="email"
          placeholder="Email"
          onChange={handleChange}
          name="email"
        />
      </form>
      <p>{temp.name}</p>
      <p>{temp.email}</p>
    </div>
  );
}
