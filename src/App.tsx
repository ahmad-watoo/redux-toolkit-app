
import TodoApp from "./screens/TodoApp.tsx";
import ProductList from "./screens/ProductList.tsx";
import AuthApp from "./screens/AuthApp.tsx";
import Posts from './screens/Posts.tsx'
import CounterApp from './screens/CounterApp'
import "./App.css";
import { Toaster } from "react-hot-toast";
export default function App() {

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-2 font-mono">
        {" "}
       <div className="rounded-3xl bg-white p-3 shadow-xl transition hover:shadow-2xl">
          {" "}
          <CounterApp />{" "}
        </div>{" "}
        {/* Todo */}{" "}
        <div className="rounded-3xl bg-white p-3 shadow-xl transition hover:shadow-2xl">
          {" "}
          <TodoApp />{" "}
        </div>{" "}
        {/* Cart */}{" "}
        <div className="rounded-3xl bg-white p-3 shadow-xl transition hover:shadow-2xl">
          {" "}
          <ProductList />{" "}
        </div>{" "}
        {/* Auth */}{" "}
        <div className="rounded-3xl bg-white p-3 shadow-xl transition hover:shadow-2xl">
          {" "}
          <AuthApp />{" "}
        </div>{" "}
        <div className="rounded-3xl bg-white p-3 shadow-xl transition hover:shadow-2xl">
          {" "}
          <Posts />{" "}
        </div>{" "}
      </div>
    </>
  );
}
