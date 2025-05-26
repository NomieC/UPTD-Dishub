// resources/js/Pages/Sejarah/Components/SectionItem.jsx
import React from 'react';

const SectionItem = ({ title, content }) => {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <p className="text-base text-gray-200 leading-relaxed whitespace-pre-line text-justify">
        {content}
      </p>
    </div>
  );
};

export default SectionItem;
