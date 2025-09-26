import { useState, useEffect } from "react";
import img6 from "../assets/Images/Image6.webp";
import img7 from "../assets/Images/Image7.png";
import img8 from "../assets/Images/Image8.png";
import img9 from "../assets/Images/Image9.webp";
import img10 from "../assets/Images/Image10.webp";
import img11 from "../assets/Images/Image11.webp";
import img12 from "../assets/Images/Image12.webp";
import img13 from "../assets/Images/Image13.webp";

const products = [
  {
    image: img6,
    name: "Pink Knit Sweater",
    oldPrice: "₦34,800.00",
    newPrice: "₦25,400.00",
    discount: "-10% OFF",
  },
  {
    image: img7,
    name: "Green Leather Hoodie Jacket",
    oldPrice: "₦28,200.00",
    newPrice: "₦20,160.00",
    discount: "-20% OFF",
  },
  {
    image: img8,
    name: "Black Zipper Leather Jacket",
    oldPrice: "₦25,400.00",
    newPrice: "₦18,400.00",
    discount: "-14% OFF",
  },
  {
    image: img9,
    name: "Mercerized Peach Cotton Lapel Shirt",
    oldPrice: "₦15,100.00",
    newPrice: "₦10,448.00",
    discount: "-12% OFF",
  },
  {
    image: img10,
    name: "Black Knit Sweater",
    oldPrice: "₦25,000.00",
    newPrice: "₦18,750.00",
    discount: "-15% OFF",
  },
  {
    image: img11,
    name: "White Knit Sweater",
    oldPrice: "₦30,500.00",
    newPrice: "₦26,400.00",
    discount: "-13% OFF",
  },
  {
    image: img12,
    name: "Grey Sweat Shirt",
    oldPrice: "₦22,000.00",
    newPrice: "₦16,750.00",
    discount: "-12% OFF",
  },
  {
    image: img13,
    name: "Black Sweat Shirt",
    oldPrice: "₦28,000.00",
    newPrice: "₦20,640.00",
    discount: "-12% OFF",
  },
];

const Products = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 4) % products.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-24 py-10 bg-white">
        <div className="text-center mb-4 text-gray-500">
            <h1 className="text-2xl  ">POPULAR RIGHT NOW</h1>
            <h2 className="underline">SHOP NOW</h2>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.slice(index, index + 4).map((product, idx) => (
          <div key={idx} className="relative text-center border p-3 rounded-lg">
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
              {product.discount}
            </div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover rounded-lg"
            />
            <h3 className="text-sm font-medium mt-3">{product.name}</h3>
            <div className="flex justify-center space-x-2 mt-2">
              <span className="text-gray-400 line-through">{product.oldPrice}</span>
              <span className="text-red-500 font-semibold">{product.newPrice}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
