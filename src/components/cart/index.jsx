import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  IoAddOutline,
  IoArrowBackOutline,
  IoCartOutline,
  IoRemoveOutline,
  IoTrashOutline,
} from "react-icons/io5";
import {
  clearCart,
  removeFromCart,
  updateQuantity,
} from "../../features/slices/cartSlice";
import { getColorHex, isLightColor } from "../../utils/colorMap";

const Cart = () => {
  const dispatch = useDispatch();
  const { cartItems, totalPrice, totalItems } = useSelector(
    (state) => state.cart,
  );

  const handleQuantityChange = (id, currentQuantity, delta) => {
    dispatch(updateQuantity({ id, quantity: currentQuantity + delta }));
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-gray-50 min-h-[calc(100vh-12rem)]">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-3xl shadow-lg p-12 md:p-16">
            <IoCartOutline className="text-6xl text-gray-300 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h1>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              You have not added any products yet. Browse our collection and
              find something you love.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition-colors"
            >
              <IoArrowBackOutline className="text-xl" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-12rem)]">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Shopping Cart
            </h1>
            <p className="text-gray-500 mt-1">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-black transition-colors font-medium"
          >
            <IoArrowBackOutline className="text-xl" />
            Continue Shopping
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="sm:w-44 md:w-52 shrink-0 bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 sm:h-full object-cover"
                  />
                </div>

                <div className="flex-1 p-5 md:p-6 flex flex-col justify-between">
                  <div className="flex justify-between gap-4">
                    <div>
                      <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                        {item.name}
                      </h2>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                        {item.size && (
                          <span className="bg-gray-100 px-2.5 py-1 rounded-md font-medium">
                            Size: {item.size}
                          </span>
                        )}
                        {item.color && (
                          <span className="inline-flex items-center gap-2">
                            Color:
                            <span
                              className={`inline-block w-4 h-4 rounded-full ${
                                isLightColor(item.color)
                                  ? "border border-gray-300"
                                  : ""
                              }`}
                              style={{
                                backgroundColor: getColorHex(item.color),
                              }}
                              title={item.color}
                            />
                            {item.color}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer shrink-0"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <IoTrashOutline className="text-xl" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <div className="inline-flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity, -1)
                        }
                        className="p-2 hover:bg-gray-100 transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <IoRemoveOutline className="text-lg" />
                      </button>
                      <span className="min-w-10 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity, 1)
                        }
                        className="p-2 hover:bg-gray-100 transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <IoAddOutline className="text-lg" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        ${item.price} each
                      </p>
                      <p className="text-xl font-bold text-green-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => dispatch(clearCart())}
              className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors cursor-pointer"
            >
              Clear entire cart
            </button>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">
                    {totalPrice >= 100 ? "Free" : "$9.99"}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-green-600">
                    $
                    {(
                      totalPrice + (totalPrice >= 100 ? 0 : 9.99)
                    ).toFixed(2)}
                  </span>
                </div>
                {totalPrice < 100 && (
                  <p className="text-xs text-gray-500 mt-2">
                    Add ${(100 - totalPrice).toFixed(2)} more for free
                    shipping
                  </p>
                )}
              </div>

              <button
                type="button"
                className="w-full py-4 rounded-xl bg-black text-white font-semibold text-lg hover:bg-gray-800 transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
