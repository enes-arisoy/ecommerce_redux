import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import {
  IoAddOutline,
  IoArrowBackOutline,
  IoCartOutline,
  IoRemoveOutline,
} from "react-icons/io5";
import { getSingleProduct } from "../../features/slices/productSlice";
import { addToCart } from "../../features/slices/cartSlice";
import { getColorHex, isLightColor } from "../../utils/colorMap";

const CardDetail = () => {
  const { id, type } = useParams();
  const dispatch = useDispatch();
  const singleData = useSelector((state) => state.products.singleProduct);
  const [selectionOverrides, setSelectionOverrides] = useState({});
  const [quantities, setQuantities] = useState({});

  const productId = singleData?.id;
  const quantity = (productId != null && quantities[productId]) || 1;
  const selectedSize =
    (productId != null && selectionOverrides[productId]?.size) ??
    singleData?.size?.[0] ??
    null;
  const selectedColor =
    (productId != null && selectionOverrides[productId]?.color) ??
    singleData?.color?.[0] ??
    null;

  const setSelectedSize = (size) => {
    if (productId == null) return;
    setSelectionOverrides((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], size },
    }));
  };

  const setSelectedColor = (color) => {
    if (productId == null) return;
    setSelectionOverrides((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], color },
    }));
  };

  useEffect(() => {
    dispatch(getSingleProduct(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (!singleData) return;

    dispatch(
      addToCart({
        id: singleData.id,
        name: singleData.name,
        image: singleData.image,
        price: singleData.price,
        size: selectedSize,
        color: selectedColor,
        quantity,
      }),
    );
  };

  const setQuantity = (value) => {
    if (productId == null) return;
    setQuantities((prev) => ({
      ...prev,
      [productId]: typeof value === "function" ? value(prev[productId] || 1) : value,
    }));
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  if (!singleData) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="animate-pulse grid md:grid-cols-2 gap-10">
          <div className="bg-gray-200 rounded-2xl aspect-3/4" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-1/4" />
            <div className="h-24 bg-gray-200 rounded" />
            <div className="h-12 bg-gray-200 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-12rem)]">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <Link
          to={`/filteredproducts/${type}`}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-black transition-colors mb-8 font-medium"
        >
          <IoArrowBackOutline className="text-xl" />
          Back to {type}
        </Link>

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative bg-gray-100 p-6 md:p-10 flex items-center justify-center">
              <img
                src={singleData.image}
                alt={singleData.name}
                className="w-full max-h-[520px] object-cover rounded-2xl shadow-md"
              />
              <span className="absolute top-6 left-6 md:top-10 md:left-10 bg-black text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                {singleData.type}
              </span>
            </div>

            <div className="p-6 md:p-10 flex flex-col justify-center">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                {singleData.gender}
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {singleData.name}
              </h1>

              <p className="text-3xl font-bold text-green-600 mb-6">
                ${singleData.price}
              </p>

              <p className="text-gray-600 leading-relaxed mb-8">
                {singleData.description}
              </p>

              {singleData.size?.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Size
                    {selectedSize && (
                      <span className="font-normal text-gray-500 ml-2">
                        — {selectedSize}
                      </span>
                    )}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {singleData.size.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-12 text-center px-4 py-2 border-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                          selectedSize === size
                            ? "border-black bg-black text-white"
                            : "border-gray-200 text-gray-700 hover:border-black hover:text-black"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {singleData.color?.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Color
                    {selectedColor && (
                      <span className="font-normal text-gray-500 ml-2">
                        — {selectedColor}
                      </span>
                    )}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {singleData.color.map((color) => (
                      <button
                        key={color}
                        type="button"
                        title={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-9 h-9 rounded-full transition-all cursor-pointer ${
                          selectedColor === color
                            ? "ring-2 ring-offset-2 ring-black scale-110"
                            : "hover:scale-105"
                        } ${
                          isLightColor(color) ? "border border-gray-300" : ""
                        }`}
                        style={{ backgroundColor: getColorHex(color) }}
                        aria-label={color}
                        aria-pressed={selectedColor === color}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  Quantity
                </h3>
                <div className="inline-flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    className="p-3 hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Decrease quantity"
                  >
                    <IoRemoveOutline className="text-xl" />
                  </button>
                  <span className="min-w-12 text-center font-semibold text-lg">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={increaseQuantity}
                    className="p-3 hover:bg-gray-100 transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <IoAddOutline className="text-xl" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-semibold text-lg bg-black hover:bg-gray-800 transition-colors duration-200 cursor-pointer"
              >
                <IoCartOutline className="text-2xl" />
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDetail;
