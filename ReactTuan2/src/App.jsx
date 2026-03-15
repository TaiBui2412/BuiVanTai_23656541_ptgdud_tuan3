import "./App.css";
import { useState } from "react";
import Header from "./componens/Bai1/Header.jsx";
import Footer from "./componens/Bai1/Footer.jsx";
import StudentInfo from "./componens/Bai1/StudentInfo.jsx";
import Input from "./componens/Bai3/Input.jsx";
import StatusBadge from "./componens/Bai4/StatusBadge.jsx";
const data = [
  {
    name: "Bùi Văn Tài",
    mssv: "23656541",
    class: "DHTH19ATT",
  },
];
function App() {
  const [count, setCount] = useState(0);

  const handleCong = () => {
    setCount(count + 1);
  };

  const handleTru = () => {
    if (count > 0) {
      setCount(count - 1);
    } else {
      alert("count phải lớn hơn 0");
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const textColor = count >= 10 ? "red" : "white";

  const [status,setStatus] = useState("online")
  const nextStatus = () =>{
    if(status === "online") setStatus("offline")
    else if(status === "offline") setStatus("busy")
    else if(status === "busy") setStatus("online")
  }


  return (
    <>
      <h1>Bài 1</h1>
      <Header></Header>
      <StudentInfo {...data[0]}></StudentInfo>
      <Footer></Footer>
      <hr />
      <br />
      <hr />
      <h1>Bài 2</h1>
      <h3 style={{ color: textColor }}>{count}</h3>
      <button onClick={handleCong}>Cộng</button>
      <button onClick={handleTru}>Trừ</button>
      <button onClick={handleReset}>Reset</button>
      <hr />
      <br />
      <hr />
      <h1>Bài 3</h1>
      <Input></Input>
      <hr />
      <br />
      <hr />
      <h1>Bài 4</h1>
      <StatusBadge status={status}></StatusBadge>
      <button onClick={nextStatus}>Đổi trạng thái</button>

    </>
  );
}

export default App;
