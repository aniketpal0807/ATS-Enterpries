import React from "react";
import { Link } from 'react-router-dom';

const Productscard = ({producttype , productdata}) => {
    if (!productdata) {
    return null;
  }

  return (
    <div>
      <section id="products" className="bg-gray-200 py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 underline">
            {producttype}  
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 m-10">
            {productdata.map((product, index) => (
              <div
                key={index}
                className="product-card bg-white p-6 rounded-2xl shadow-xl transition-transform transform hover:-translate-y-2 hover:shadow-2xl"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full  object-contain h-60 m-auto rounded-lg mb-4"
                  // Fallback for image loading error
                  onError={(e) => {
                    e.target.onerror = null; // prevents infinite loop
                    e.target.src = "https://placehold.co/400x240?text=Product";
                  }}
                />
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600">{product.description}</p>
                <Link
                  to={product.link}
                  className="mt-4 inline-block text-blue-600 hover:underline"
                >
                  See All →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Productscard;
