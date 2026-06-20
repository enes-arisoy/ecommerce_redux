import { IoStorefrontOutline } from "react-icons/io5";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <div>
      <div className="flex flex-row items-center">
        <hr className="h-px w-4/5 bg-gray-400 opacity-50 outline-none border-none mx-auto" />
      </div>
      <div className="flex justify-around items-center pt-2">
        <div>
          <IoStorefrontOutline className="h-16 w-full" /> Online Store
        </div>

        <p className="text-black text-sm">
          {" "}
          Copyright &copy; {year} Designed by Enes
        </p>
      </div>
    </div>
  );
};

export default Footer;
