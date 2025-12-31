import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
        Blueprint to 3D Model
      </h1>
      <p className="text-gray-400 mt-2">
        Turn 2D plans into 3D objects with AI.
      </p>
    </div>
  );
};

export default Header;