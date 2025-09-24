"use client";
import React from 'react';
import Image from "next/image";

const Navigation = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-lg border-b border-gray-800">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-3 hover:scale-105 transition-transform duration-200">
                        <div className="w-10 h-10 rounded-full overflow-hidden relative animate-spin-slow">
                            <Image
                                src="/c8b7de0e774c5e7377677176a3256a361562c727.png"
                                alt="Avengers Team Logo"
                                width={40}
                                height={40}
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <div>
                            <h1 className="font-semibold text-lg bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent">
                                Avengers Team
                            </h1>
                            <p className="text-xs text-gray-400">Hello World Coders</p>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        {["Home", "Committees", "FAQ", "Join"].map((item, index) => (
                            <a
                                key={index}
                                href={`#${item.toLowerCase().replace("committees", "technical")}`}
                                className="text-sm font-medium text-gray-400 hover:text-white transition-all duration-300 relative group hover:-translate-y-0.5"
                            >
                                {item}
                                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-blue-500 group-hover:w-full transition-all duration-300" />
                            </a>
                        ))}
                    </div>

                    <button className="hidden sm:flex px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-blue-600 hover:from-blue-600 hover:to-red-500 rounded-md shadow-lg shadow-red-500/25 hover:scale-105 active:scale-95 transition-all duration-200">
                        Apply Now
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
