import {
  IoCartOutline,
  IoHeartOutline,
  IoStorefrontOutline,
} from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { signOut } from "../../features/slices/authSlice";

const Navbar = () => {

  const {totalItems} = useSelector((state)=> state.cart)
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  console.log(user)
  return (
    <div>
      <div className=" bg-black w-full text-white py-4">
        <h3 className="text-center tracking-normal text-2xl">Welcome ALL</h3>
      </div>

      <div className="flex justify-around items-center">
        <div>
          <IoStorefrontOutline className="h-24 w-full" />
        </div>

        <div className="flex flex-row items-center">
          {user && user.name && <p className="text-xl font-bold tracking-normal leading-none mr-2">{user.name}</p>}
          {user && <button onClick={() => dispatch(signOut())} className="text-xl font-bold tracking-normal leading-none mr-2 cursor-pointer">
            Logout
          </button>}

          <IoHeartOutline className="h-8 w-full" />
          <p className=" text-xl font-semibold tracking-normal leading-none ml-2">
            WishList
          </p>
        </div>
        <div className=" flex flex-row items-center cursor-pointer">
          <p className=" text-xl font-semibold tracking-normal leading-none mr-2">
            Cart
          </p>
          <div className="relative">
          <IoCartOutline className="h-10 w-full " />
          <Link to={"cart"} className="absolute -top-5 -right-5 bg-red-400 w-6 h-6 p-4 rounded-full items-center justify-center flex text-lg text-white"> {totalItems} </Link>
          </div>
        </div>
      </div>
      <div className="flex justify-around w-full bg-black p-4">
        <div className="text-center text-white text-xl font-bold tracking-normal leading-none">
            50% OFF ALL PRODUCTS
        </div>
        <div className="text-center text-white text-xl font-bold tracking-normal leading-none">
            FREE SHIPPING ON ORDERS OVER $100
        </div>
        <div className="text-center text-white text-xl font-bold tracking-normal leading-none">
            NEW ARRIVALS JUST IN
        </div>

      </div>
    </div>

  );
};

export default Navbar;
