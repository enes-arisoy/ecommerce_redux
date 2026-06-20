import { Link } from "react-router-dom";
const Card = ({ product }) => {
  return (
    <Link
      to={`/carddetail/${product.type}/${product.id}`}
      key={product.id}
      className="bg-white w-80 rounded-2xl shadow-md overflow-hidden hover:shadow-xl duration-300"
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-70 object-cover"
      />

      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold">{product.name}</h2>

          <span className="text-green-600 font-bold">${product.price}</span>
        </div>
        <span className="text-gray-800 text-sm bg-gray-200 p-1 rounded font-semibold">
          {product.type}
        </span>

        <p className="text-gray-500 mt-1 text-md">{product.description}</p>

        <button className="w-full mt-5 py-3 rounded-lg cursor-pointer text-white duration-200 bg-black hover:bg-gray-800">
          Discover
        </button>
      </div>
    </Link>
  );
};

export default Card;
