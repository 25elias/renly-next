import Image from "next/image";
import products from "../../../public/api/products";

function Destination() {
  return (
    <div className="wrapper py-12 flex flex-col gap-4">
      <p className="uppercase text-xs text-gray-800 text-center">
        Top must-visit destination in the maldives
      </p>
      <p className="text-2xl text-gray-900 tracking-wide text-center mb-8 mt-4">
        Must-visit Maldives Attractions
      </p>
      <div className="post">
        {products.slice(0, 4).map(({ category, image }) => {
          return (
            <div
              key={category}
              className="w-full min-h-[400px] rounded-md overflow-hidden relative"
            >
              <div className="">
                <Image
                  src={image}
                  alt={category}
                  width={300}
                  height={400}
                  className="w-full max-h-[400px] min-h-[400px] center rounded-md overflow-hidden"
                />
                <p className="text_center tracking-wide">{category}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Destination;
