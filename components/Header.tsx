
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">فندقي</h1>
        <div className="flex items-center space-x-4 space-x-reverse">
          <a href="#" className="text-gray-600 hover:text-blue-600 transition duration-300">الفنادق</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 transition duration-300">العروض</a>
          <a href="#" className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition duration-300">تسجيل الدخول</a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
