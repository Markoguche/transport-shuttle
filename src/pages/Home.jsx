import img1 from "../assets/Images/image1.png";
import img2 from "../assets/Images/Image2.webp";
import img3 from "../assets/Images/Image3.png";
import img4 from "../assets/Images/Image4.webp";
import img5 from "../assets/Images/Image5.png";
import img14 from "../assets/Images/Image14.webp";
import img15 from "../assets/Images/Image15.webp";
// import img16 from "../assets/Images/Image16.webp";

import Products from "../pages/Products";

const Home = () => {
  const categories = [
    { image: img2, title: "Sweaters/Knitwears" },
    { image: img4, title: "T-Shirts" },
    { image: img5, title: "Leather Jackets" },
    { image: img3, title: "Denim Jackets" },
  ];
  const specials = [
    { image: img14, title: "Patterned Knitwears" },
    { image: img15, title: "Shirts" },
    
  ];
  
  return (
    <div>
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 lg:px-24 bg-gray-100 min-h-screen">
        <div className="max-w-lg text-center lg:text-left">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            All Day <br />
            <span className="text-black">Comfort</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mt-4">
            Transition from the gym to a coffee run in comfort and style.
          </p>
          <div className="mt-6 bg-white p-4 shadow-lg w-72 mx-auto lg:mx-0">
            <a href="">
              <h3 className="text-sm font-bold text-gray-700">SHOP MEN</h3>
            </a>
            <a href="">
              <p className="text-gray-500 text-sm">
                Your favorites, in new prints and styles.
              </p>
            </a>
          </div>
        </div>
        <img
          src={img1}
          alt="Fashion"
          className="w-full md:w-3/4 lg:w-1/2 h-auto border-none mt-8 lg:mt-0"
        />
      </div>

      {/* Categories Section */}
      <div className="px-6 md:px-12 lg:px-24 py-10 bg-white">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-gray-500">
          {categories.map((category, index) => (
            <div key={index} className="text-center">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-64 object-cover rounded-lg"
              />
              <h3 className="text-lg font-medium mt-3">{category.title}</h3>
              <button className="mt-2 px-6 py-2 bg-gray-500 text-white font-semibold hover:bg-black">
                SHOP NOW
              </button>
            </div>
          ))}
        </div>
      </div>

      
      <Products />

  <div className="px-6 md:px-12 lg:px-24 py-10 bg-white   ">
  <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center ">
    {specials.map((special, index) => (
      <div key={index} className="text-center w-full max-w-[200px] mx-auto ">
        <img
          src={special.image}
          alt={special.title}
          className="w-full h-64 object-cover rounded-lg"
        />
        <h3 className="text-lg font-medium mt-3">{special.title}</h3>
        <button className="mt-2 px-6 py-2 bg-gray-500 text-white font-semibold hover:bg-black">
          SHOP NOW
        </button>
      </div>
    ))}
  </div>
</div>


    </div>
  );
};

export default Home;
