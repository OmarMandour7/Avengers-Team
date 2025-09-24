import Image from "next/image";
import React from "react";

const HeroSection = () => {
        return (
            <section id="home" className="pt-24 pb-12 min-h-screen flex items-center relative overflow-hidden">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gradient-to-br from-red-500/20 to-transparent animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-gradient-to-br from-blue-500/20 to-transparent animate-bounce"></div>
                    <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-gradient-to-br from-white/15 to-transparent transform -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
                </div>

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center space-y-8 mb-16">
                        <div className="space-y-6">
                            <div className="flex justify-center mb-6">
                                <Image
                                    src="/Avengers Logo.png"
                                    alt="Avengers Team Logo"
                                    width={300}
                                    height={300}
                                    className=" w-50 h-50 object-contain  hover:scale-125 transition-transform duration-500"
                                />
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight">
                                <span className="bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent animate-pulse">Avengers</span>{" "}
                                <span className="bg-gradient-to-r from-blue-500 to-red-600 bg-clip-text text-transparent">Team</span>
                            </h1>
                            <div className="flex justify-center space-x-4">
                                {["🦾", "🚀", "⚡", "🌟"].map((emoji, index) => (
                                    <span
                                        key={index}
                                        className="text-4xl animate-bounce"
                                        style={{ animationDelay: `${index * 0.3}s` }}
                                    >
                                        {emoji}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="text-xl sm:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
                                Assembling the world's mightiest <span className="text-red-400 font-semibold">developers</span> and{" "}
                                <span className="text-blue-400 font-semibold">innovators</span> to code the future
                            </p>
                        </div>

                        <div className="max-w-4xl mx-auto bg-black/40 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:scale-105 transition-transform duration-300">
                            <p className="text-lg leading-relaxed">
                                <span className="text-white font-semibold">Our Mission:</span> To assemble a legendary team of coders,
                                hackers, and tech heroes who will develop groundbreaking solutions, defend against cyber threats,
                                and save the digital world one line of code at a time. Together, we are stronger.
                            </p>
                        </div>

                        <div className="flex flex-col  sm:flex-row gap-6 justify-center">
                            <button className="px-10 py-3 text-lg text-white bg-gradient-to-r from-red-500 to-blue-600 hover:from-blue-600 hover:to-red-500 rounded-md shadow-lg shadow-red-500/25 hover:scale-105 active:scale-95 transition-all duration-200">
                                🦾 Join the Avengers
                            </button>
                            <button className="px-10 py-3 text-lg border border-blue-500 text-blue-400 hover:bg-blue-500/20 hover:border-red-500 rounded-md hover:scale-105 active:scale-95 transition-all duration-200">
                                🔍 View Teams
                            </button>
                        </div>
                    </div>

                    {/* Hero Images Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                        {[
                            {
                                src: "https://images.unsplash.com/photo-1646579886741-12b59840c63f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWJyYW50JTIwdGVjaG5vbG9neSUyMHRlYW18ZW58MXx8fHwxNzU3NDU3MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                                alt: "Avengers tech team",
                                className: "lg:col-span-2"
                            },
                            {
                                src: "https://images.unsplash.com/photo-1753715613373-90b1ea010731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGNvZGluZyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTczNjQ4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                                alt: "Coding workspace",
                                className: ""
                            },
                            {
                                src: "https://images.unsplash.com/photo-1691405414557-3e2ddcc0850f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwbGlnaHRzJTIwdGVjaHxlbnwxfHx8fDE3NTc0NTcwMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                                alt: "Tech innovation",
                                className: ""
                            },
                            {
                                src: "https://images.unsplash.com/photo-1637150899351-0ce1779710c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkaWVudCUyMGhvbG9ncmFwaGljJTIwZGVzaWdufGVufDF8fHx8MTc1NzQ1NzAyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                                alt: "Digital innovation",
                                className: "lg:col-span-2"
                            }
                        ].map((image, index) => (
                            <div
                                key={index}
                                className={`relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-red-500/20 via-gray-800 to-blue-500/20 hover:scale-105 transition-transform duration-300 ${image.className}`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 via-transparent to-blue-500/20 z-10"></div>
                                <div className="w-full h-full bg-gray-800 flex items-center justify-center text-white text-lg">


                                    <Image src={`${image.src}`} height={5000} width={5000} alt="hi"/>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Statistics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                        {[
                            { number: "6", label: "Hero Teams", color: "text-red-400" },
                            { number: "120+", label: "Active Heroes", color: "text-blue-400" },
                            { number: "35+", label: "Missions Completed", color: "text-white" },
                            { number: "15", label: "Events This Year", color: "text-red-400" }
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="text-center bg-black/40 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:scale-105 hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className={`text-4xl font-bold mb-2 ${stat.color} animate-pulse`}>
                                    {stat.number}
                                </div>
                                <div className="text-sm text-gray-400">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* About Section */}
                    <div className="text-center max-w-4xl mx-auto space-y-6 holographic  backdrop-blur-md rounded-2xl p-12 border border-white/30 ">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent ">
                            About Avengers Team
                        </h2>
                        <div className="space-y-4 text-white leading-relaxed">
                            <p>
                                The Avengers Team is Earth's mightiest group of developers, where extraordinary individuals
                                come together to face the impossible challenges of the digital age. We are more than just
                                programmers - we are heroes who wield code as our superpower to protect and serve the tech community.
                            </p>
                            <p>
                                Our team operates through specialized hero squads that focus on different aspects of technology,
                                from web development and cybersecurity to data science and design. This structure allows our heroes
                                to develop their unique abilities while collaborating on epic missions that change the world,
                                one commit at a time.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        );
    };

    export default HeroSection;
