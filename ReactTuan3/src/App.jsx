import "./App.css";
import Form from "./components/Bai1/Form.jsx";
import Clock from "./components/Bai2/Clock.jsx";
import ProductFilter from "./components/Bai3/ProductFilter.jsx";
import TodoApp from "./components/Bai4/TodoApp.jsx";
import Stopwatch from "./components/Bai5/Stopwatch.jsx";
import FetchUsers from "./components/Bai6/FetchUsers.jsx";
import { ThemeProvider } from "./components/Bai7/ThemeProvider.jsx";
import Layout from "./components/Bai7/Layout.jsx";
import Card from "./components/Bai7/Card.jsx";
function App() {
  return (
    <>
      <h1>Bài 1</h1>
      <Form />
      <br />
      <br />
      <br />
      <h1>Bài 2</h1>
      <Clock />
      <br />
      <br />
      <br />
      <h1>Bài 3</h1>
      <ProductFilter />
      <br />
      <br />
      <br />
      <h1>Bài 4</h1>
      <TodoApp />
      <br />
      <br />
      <br />
      <h1>Bài 5</h1>
      <Stopwatch />
      <br />
      <br />
      <br />
      <h1>Bài 6</h1>
      <FetchUsers />
      <br />
      <br />
      <br />
      <h1>Bài 7</h1>
      <ThemeProvider>
        <Layout>
          <Card />
        </Layout>
      </ThemeProvider>
    </>
  );
}

export default App;
