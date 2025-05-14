// components/Loader.jsx
"use client";

import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const Loader = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-screen z-50 flex items-center justify-center bg-white dark:bg-[#151130]">
      <DotLottieReact
        src="https://lottie.host/fb464c61-bea1-427b-b78a-be0629f32a59/K5IWJVbwoA.lottie"
        loop
        autoplay
      />
    </div>
  );
};

export default Loader;
