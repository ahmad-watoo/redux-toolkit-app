import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'  
import TodoApp from './screens/TodoApp.jsx'
import ProductList from './screens/ProductList.jsx'
import './App.css'
import { increment, decrement, incrementByAmount ,reset} from './slices/counterSlice'
export default function App() {
  const dispatch = useDispatch()
const count = useSelector((state) => state.counter.value)
  return (
   <>
  <div className="min-h-screen bg-slate-100 p-8">
    <div className="mx-auto max-w-7xl">
      <h1 className="mb-8 text-center text-4xl font-bold text-slate-800">
        Redux Toolkit Dashboard
      </h1>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Counter Card */}
        <div className="rounded-3xl bg-white p-8 shadow-xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-700">
            Counter App
          </h2>

          <h1 className="mb-8 text-center text-7xl font-extrabold text-indigo-600">
            {count}
          </h1>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => dispatch(increment())}
              className="rounded-xl bg-green-500 py-3 text-xl font-semibold text-white transition hover:bg-green-600"
            >
              +1
            </button>

            <button
              onClick={() => dispatch(decrement())}
              className="rounded-xl bg-red-500 py-3 text-xl font-semibold text-white transition hover:bg-red-600"
            >
              -1
            </button>

            <button
              onClick={() => dispatch(incrementByAmount(5))}
              className="rounded-xl bg-indigo-500 py-3 text-xl font-semibold text-white transition hover:bg-indigo-600"
            >
              +5
            </button>

            <button
              onClick={() => dispatch(reset())}
              className="rounded-xl bg-amber-500 py-3 text-xl font-semibold text-white transition hover:bg-amber-600"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Todo Card */}
        <div className="rounded-3xl bg-white p-8 shadow-xl">
          <TodoApp />
        </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl">
          <ProductList />
        </div>
      </div>
    </div>
  </div>
</>
  );
}
