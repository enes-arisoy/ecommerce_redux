import { buttons } from "../../data/dummydata";
import { Link } from "react-router-dom";
import heroImage from "../../assets/images/pexels-timothy-huliselan-205951426-32367356.jpg";

const NavigateButtons = () => {
  return (
    <div>


    <div className="flex flex-row items-center justify-around mb-15">
      {buttons.map((item) => (
        <Link
          key={item}
          to={`/filteredproducts/${encodeURIComponent(item)}`}
          className="bg-gray-100 py-2 px-8 text-lg font-semibold rounded border border-gray-400 cursor-pointer hover:bg-gray-200 duration-200 ease-in"
        >
          {item}
        </Link>
      ))}
      </div>

      <main className="flex flex-col mb-15" >
        <h2 className="bg-amber-500 text-2xl w-1/3 mx-auto text-center rounded p-2 font-bold">50% OFF ALL PRODUCTS</h2>
        <img src={heroImage} alt="Promotional banner" className="w-2/5 h-140 mx-auto mt-4 rounded-2xl" />
      </main>
    </div>
  );
};

export default NavigateButtons;
