import React from 'react';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Premium Quality,
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              {' '}Exceptional Value
            </span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Discover our curated collection of premium products designed to enhance your lifestyle. 
            From cutting-edge electronics to sustainable fashion, we deliver excellence in every category.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="group px-8 py-4 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
              <span>Shop Now</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="px-8 py-4 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors duration-300">
              View Categories
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex items-center justify-center space-x-3">
              <div className="p-3 bg-slate-800 rounded-full">
                <Star className="h-6 w-6 text-amber-400" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold">Premium Quality</h3>
                <p className="text-slate-400 text-sm">Carefully selected products</p>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-3">
              <div className="p-3 bg-slate-800 rounded-full">
                <Truck className="h-6 w-6 text-amber-400" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold">Fast Shipping</h3>
                <p className="text-slate-400 text-sm">Free delivery over $99</p>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-3">
              <div className="p-3 bg-slate-800 rounded-full">
                <Shield className="h-6 w-6 text-amber-400" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold">Secure Payment</h3>
                <p className="text-slate-400 text-sm">100% protected checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};