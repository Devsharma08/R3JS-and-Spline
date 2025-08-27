import React, { Suspense } from "react";

const Spline = React.lazy(() => import("@splinetool/react-spline"));

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex justify-center items-center bg-gradient-to-b from-black to-gray-900">
      
      {/* 3D Spline scene */}
      <Suspense fallback={<div className="text-white">Loading 3D...</div>}>
        <Spline scene="https://prod.spline.design/60NHckrLjEzfCKNF/scene.splinecode" />
      </Suspense>

      {/* Overlay content */}
      <div className="absolute top-1/3 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
          Welcome to <span className="text-green-400">TourEase</span>
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          Your AI-powered travel assistant 🚀
        </p>
        <button className="mt-6 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-2xl shadow-lg transition duration-300">
          Get Started
        </button>
      </div>
    </div>
  );
}
