import {
  increment,
  decrement,
  incrementByAmount,
  reset,
} from "../slices/counterSlice";
import { useAppSelector, useAppDispatch } from "../hooks";
function CounterApp(){
    const dispatch = useAppDispatch();
     const count = useAppSelector((state) => state.counter.value);
     return(
      
        <div className="rounded-3xl bg-white p-3 shadow-xl transition hover:shadow-2xl">
          {" "}
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-700">
            {" "}
            Counter App{" "}
          </h2>{" "}
          <h1 className="mb-8 text-center text-5xl font-extrabold text-indigo-600 sm:text-7xl">
            {" "}
            {count}{" "}
          </h1>{" "}
          <div className="grid grid-cols-2 gap-3">
            {" "}
            <button
              onClick={() => dispatch(increment())}
              className="rounded-xl bg-green-500 py-3 text-lg font-semibold text-white hover:bg-green-600"
            >
              {" "}
              +1{" "}
            </button>{" "}
            <button
              onClick={() => dispatch(decrement())}
              className="rounded-xl bg-red-500 py-3 text-lg font-semibold text-white hover:bg-red-600"
            >
              {" "}
              -1{" "}
            </button>{" "}
            <button
              onClick={() => dispatch(incrementByAmount(5))}
              className="rounded-xl bg-indigo-500 py-3 text-lg font-semibold text-white hover:bg-indigo-600"
            >
              {" "}
              +5{" "}
            </button>{" "}
            <button
              onClick={() => dispatch(reset())}
              className="rounded-xl bg-amber-500 py-3 text-lg font-semibold text-white hover:bg-amber-600"
            >
              {" "}
              Reset{" "}
            </button>{" "}
          </div>{" "}
        </div>
     )

}
export default CounterApp