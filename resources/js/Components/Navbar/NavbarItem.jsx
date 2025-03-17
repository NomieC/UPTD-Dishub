import React, { useState } from "react";

const NavbarItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <a href={item.link} className="text-gray-700 hover:text-black px-3 py-2 transition font-medium">
        {item.title}
      </a>

      {/* Mega Menu - Hanya jika ada submenu */}
      {item.subMenu && (
        <div
          className={`absolute left-1/2 transform -translate-x-1/2 top-full w-64 bg-white drop-shadow-xl rounded-2xl p-4 opacity-0 scale-95 transition-all duration-300 ease-in-out ${
            isOpen ? "opacity-100 scale-100" : ""
          }`}
        >
          <ul className="flex flex-col space-y-2">
            {item.subMenu.map((sub, subIndex) => (
              <li key={subIndex}>
                <a href={sub.link} className="block p-3 rounded-lg hover:bg-gray-100 transition">
                  {sub.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
};

export default NavbarItem;
