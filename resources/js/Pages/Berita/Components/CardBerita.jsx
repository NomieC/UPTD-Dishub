import React from "react";

const CardBerita = ({ image, title, excerpt, date, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl flex-grow shadow-md hover:shadow-xl transition duration-300 overflow-hidden cursor-pointer max-w-sm"
    >
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-base font-semibold mb-2 line-clamp-2 text-gray-800">
          {title}
        </h2>
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
          {excerpt}
        </p>

        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex items-center gap-2">
            <div>
              <p className="text-xs text-gray-400">{date}</p>
            </div>
          </div>

          <button className="text-gray-400 hover:text-gray-600">
            Bookmark
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardBerita;