// app/components/Development.tsx

"use client";
import { FaDesktop, FaAndroid, FaApple, FaShoppingCart, FaPaintBrush, FaReact, FaLaravel, FaWordpress } from 'react-icons/fa';
import Image from "next/image";

export default function Development() {
  return (
    <div className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid gap-8 grid-cols-1 lg:grid-cols-2 items-center">
        <div className="flex justify-center lg:justify-end relative">
          <div className="relative">
            {/* Main Image */}
            <Image
              src="https://img.freepik.com/free-vector/front-end-concept-illustration_114360-22213.jpg?t=st=1718268186~exp=1718271786~hmac=ba3cff253ff18518981f69b870209bdcafdcf50cc4e9306fbfc6372037cff942&w=740"
              alt="Design and Development Illustration"
              width={550}
              height={300}
              className="main-image max-w-full h-auto object-cover"
              priority={true}
            />
          
          </div>
        </div>

        {/* Text & Features Section */}
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Design & Development
          </h2>

          <div className="w-full flex mb-8">
            <div className="relative w-[10%] md:w-[10%] lg:w-[15%]">
              <div className="absolute top-0 left-0 h-2 bg-green-300 rounded-full animate-progress" />
              <div className="h-2 bg-gray-200 rounded-full" />
            </div>
          </div>

          <p className="text-lg text-gray-600 mb-6">
            Transforming visions into digital reality. We craft responsive designs and develop
            cutting-edge web and mobile solutions, ensuring your online presence stands out.
            Elevate your brand with our expert design and development services.
          </p>

          <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
            <div className="flex items-center bg-white p-4 shadow-md rounded-lg hover:bg-[#58cea4] group transition duration-300">
              <FaDesktop className="text-green-500 text-2xl mr-4 group-hover:text-white" />
              <span className="text-gray-800 group-hover:text-white">Responsive design</span>
            </div>
            <div className="flex items-center bg-white p-4 shadow-md rounded-lg hover:bg-[#58cea4] group transition duration-300">
              <FaReact className="text-green-500 text-2xl mr-4 group-hover:text-white" />
              <span className="text-gray-800 group-hover:text-white">React web development</span>
            </div>
            <div className="flex items-center bg-white p-4 shadow-md rounded-lg hover:bg-[#58cea4] group transition duration-300">
              <FaAndroid className="text-green-500 text-2xl mr-4 group-hover:text-white" />
              <span className="text-gray-800 group-hover:text-white">
                Android apps development
              </span>
            </div>
            <div className="flex items-center bg-white p-4 shadow-md rounded-lg hover:bg-[#58cea4] group transition duration-300">
              <FaLaravel className="text-green-500 text-2xl mr-4 group-hover:text-white" />
              <span className="text-gray-800 group-hover:text-white">Laravel web development</span>
            </div>
            <div className="flex items-center bg-white p-4 shadow-md rounded-lg hover:bg-[#58cea4] group transition duration-300">
              <FaApple className="text-green-500 text-2xl mr-4 group-hover:text-white" />
              <span className="text-gray-800 group-hover:text-white">iOS apps development</span>
            </div>
            <div className="flex items-center bg-white p-4 shadow-md rounded-lg hover:bg-[#58cea4] group transition duration-300">
              <FaPaintBrush className="text-green-500 text-2xl mr-4 group-hover:text-white" />
              <span className="text-gray-800 group-hover:text-white">UX/UI design</span>
            </div>
            <div className="flex items-center bg-white p-4 shadow-md rounded-lg hover:bg-[#58cea4] group transition duration-300">
              <FaShoppingCart className="text-green-500 text-2xl mr-4 group-hover:text-white" />
              <span className="text-gray-800 group-hover:text-white">
                E-commerce development
              </span>
            </div>
            <div className="flex items-center bg-white p-4 shadow-md rounded-lg hover:bg-[#58cea4] group transition duration-300">
              <FaWordpress className="text-green-500 text-2xl mr-4 group-hover:text-white" />
              <span className="text-gray-800 group-hover:text-white">
                WordPress Development
              </span>
            </div>
          </div>
        </div>
      </div>
 
    </div>
  );
}
