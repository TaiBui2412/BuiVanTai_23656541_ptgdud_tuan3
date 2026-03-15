import { useState } from "react";
import "./Form.css"
export default function Form() {
  const [info, setInfo] = useState({
    name: "",
    email: "",
    age: "",
  });
  const handleChange=(e)=>{
    const {name,value} = e.target;
    setInfo(prev => ({...prev,[name]:value}))
  }
  return (
    <div>
      <h2>Form thông tin người dùng</h2>
      <form>
        <input type="text" placeholder="Tên" name="name" onChange={handleChange}/>
        <input type="email" placeholder="Email" name="email" onChange={handleChange}/>
        <input type="number" placeholder="Tuổi" name="age" onChange={handleChange}/>
      </form>
      <p>tên: {info.name}</p>
      <p>email: {info.email}</p>
      <p>tuổi: {info.age}</p>
    </div>
  );
}
