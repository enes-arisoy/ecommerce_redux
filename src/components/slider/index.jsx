import { useDispatch, useSelector } from "react-redux";
import { sliderData } from "./../../data/dummydata";
import { nextSlide, prevSlide } from "../../features/slices/sliderSlice";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { GoDotFill } from "react-icons/go";

const Slider = () => {
  const sliderValue = useSelector((state) => state.slider.value);

  const dispatch = useDispatch();

  return (
    <div className="relative">
      {sliderData.map((item, index) => (
        <div
          key={item.id}
          className={` ${sliderValue === index ? "block" : "hidden"} `}
        >
          <div>
            <img src={item.image} alt={item.title} className="h-190 w-full " />
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white">
            <h2 className="text-4xl font-bold"> {item.title} </h2>
            <p className="mt-3"> {item.description} </p>
            <button className="mt-5 bg-white text-black px-4 py-2 rounded">
              {item.buttonText}
            </button>
          </div>

          <div className="flex  gap-10 p-2">
            <button
              onClick={() => dispatch(prevSlide())}
              className="mt-5 bg-black/80 text-white px-4 py-2 rounded absolute left-5 top-70"
            >
              <IoIosArrowBack />
            </button>
            <button
              onClick={() => dispatch(nextSlide())}
              className="mt-5 bg-black/80 text-white px-4 py-2 rounded absolute right-5 top-70"
            >
              <IoIosArrowForward />
            </button>
          </div>

          <div className="absolute flex text-white/60 bottom-10 left-1/2">
            {sliderData.map((dot, index)=> (
              <div key={index} className={`${sliderValue===index && "text-black" }`}>


              <button >
                <GoDotFill size={25} />
              </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Slider;
