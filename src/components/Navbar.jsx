import logo from "../assets/Images/logo.png";

export default function Navbar() {
  return (
    <div className="w-full">
      {/* Top Discount Banner */}
      <div className="bg-red-600 text-white text-center py-2 text-xs md:text-sm font-bold">
        UP TO 30% OFF ALL ITEMS
      </div>

      {/* Navbar */}
      <div className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between px-4 md:px-8 py-4">
          {/* Logo */}
          <img src={logo} alt="logo" className="h-8 w-24 mb-3 md:mb-0" />

          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search"
            className="border p-2 w-full md:w-1/3 rounded"
          />

          {/* Account & Cart */}
          <div className="flex items-center space-x-4 mt-3 md:mt-0">
            <div className="cursor-pointer">ACCOUNT</div>
            <div className="cursor-pointer relative">
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs px-1.5 rounded-full">
                0
              </span>
              🛒
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-wrap justify-center space-x-4 md:space-x-6 py-2 border-b text-xs md:text-sm">
        {[
          "T-SHIRTS",
          "JACKETS",
          "DENIM JEANS",
          "ACCESSORIES",
        ].map((item) => (
          <div key={item} className="cursor-pointer hover:underline px-2">
            {item}
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="bg-black text-white text-center py-3 px-4">
        <p className="text-xs md:text-sm">
          Have Issues In Placing Order? Call Us/WhatsApp On{" "}
          <span className="font-bold">+234 813 978 9000</span>
        </p>
        <button className="mt-2 bg-gray-300 text-black px-3 py-2 text-xs md:text-sm rounded">
          SEND US A WHATSAPP MESSAGE
        </button>
      </div>
    </div>
  );
}
