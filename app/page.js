"use client";
import React from 'react';
import HeroSection from "@/app/Components/HeroSection";
import TechnicalSection from "@/app/Components/TechnicalSection";
import JoinSection from "@/app/Components/JoinSection";

const Page = () => {
    return (
        <div>
            <HeroSection />
            <TechnicalSection />
            <JoinSection/>
        </div>
    );
};

export default Page;