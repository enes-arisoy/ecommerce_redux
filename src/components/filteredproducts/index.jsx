import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { productsData } from "../../data/dummydata";
import Card from "./../card/index";

const FilteredProducts = () => {
  const { type } = useParams();
  const products = useMemo(
    () => productsData.filter((data) => data.type === type),
    [type]
  );

  return (
    <div className="p-10">
      <div className="inline-flex py-2 px-8 text-2xl rounded bg-gray-300">
        <h2 className="font-semibold">{type}</h2>
      </div>
      <div className="flex flex-wrap gap-8 mt-8">
        {products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default FilteredProducts;
