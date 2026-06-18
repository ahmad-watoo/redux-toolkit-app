import {addToCart, removeFromCart, ClearCart} from '../slices/cartSlice'
import toast from "react-hot-toast";
import { useAppSelector, useAppDispatch } from "../hooks";

const products = [
    {id:1, name:"shirt", price:2300},
    {id:2, name:"shoes", price:2200},
    {id:3, name:"jeans", price:1300},
]

function ProductList() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
  const handleAddToCart = (product:any) => {
  dispatch(addToCart(product));
  toast.success(`${product.name} added to cart`);
};
  const handleRemoveFromCart = (item:any) => {
  dispatch(removeFromCart(item.id));
  toast.error(`${item.name} removed from cart`);
};
 
const handleClearCart = () => {
  dispatch(ClearCart());
  toast.success("Cart Cleared");
};
  return (
    <div className="mx-auto max-w-5xl p-2">
      <div className="grid gap-2 lg:grid-cols-2">
        {/* Products Card */}
        <div className="rounded-3xl bg-white p-6 shadow-xl">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Products
          </h2>

          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-4"
              >
                <div>
                  <h3 className="font-semibold text-slate-700">
                    {product.name}
                  </h3>
                  <p className="text-slate-500">
                    Rs {product.price.toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={handleAddToCart.bind(null, product)}
                  className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 whitespace-nowrap"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Card */}
        <div className="rounded-3xl bg-white p-6 shadow-xl">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-800">
              Shopping Cart
            </h2>

            <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-600 whitespace-nowrap">
              {cartItems.length} Items
            </span>
          </div>

          {cartItems.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              🛒 Your cart is empty
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 p-4"
                  >
                    <div>
                      <h3 className="font-semibold text-slate-700">
                        {item.name}
                      </h3>

                      <p className="text-sm text-slate-500">
                        Qty: {item.qty}
                      </p>

                      <p className="text-sm font-medium text-indigo-600">
                        Rs {(item.price * item.qty).toLocaleString()}
                      </p>
                    </div>

                    <button
                      onClick={handleRemoveFromCart.bind(null, item)}
                      className="rounded-lg bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-3 border-t pt-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-lg font-semibold text-slate-700">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-green-600">
                    Rs {totalPrice.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={handleClearCart}
                  className="w-full rounded-xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600"
                >
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
export default ProductList;