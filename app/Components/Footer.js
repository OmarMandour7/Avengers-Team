import React from 'react';
import Image from "next/image";

const Footer = () => {
    return (
        <footer className="relative overflow-hidden">

            <div className="relative z-10 holographic backdrop-blur-md border-t border-white/20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3 hover:scale-105 transition-transform duration-300">
                                <div className="w-15 h-15 rounded-full flex items-center justify-center relative overflow-hidden">

                                    <Image
                                        src="/c8b7de0e774c5e7377677176a3256a361562c727.png"
                                        alt="Avengers Team Logo"
                                        width={100}
                                        height={100}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent">Avengers Team</h4>
                                    <p className="text-xs text-gray-400">Hello World Coders</p>
                                </div>
                            </div>
                            <p className="text-sm leading-relaxed text-white">
                                Fostering <span className="text-blue-400 font-semibold">innovation</span> and{" "}
                                <span className="text-purple-400 font-semibold">excellence</span> in technology through collaborative learning,
                                hands-on projects, and community building.
                            </p>
                            <div className="flex space-x-4">
                                {["Discord", "GitHub", "LinkedIn"].map((social, index) => (
                                    <a
                                        key={social}
                                        href="#"
                                        className="text-xs text-gray-400 hover:text-blue-400 transition-colors hover:scale-110 hover:-translate-y-1 duration-300"
                                    >
                                        {social}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-medium text-sm bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center space-x-2">
                                <span className="animate-spin">⚙️</span>
                                <span>Hero Squads</span>
                            </h4>
                            <ul className="space-y-2 text-xs text-gray-400">
                                {[
                                    { name: "Software Development", icon: "💻" },
                                    { name: "Cybersecurity", icon: "🛡️" },
                                    { name: "Data Science & Analytics", icon: "📊" },
                                    { name: "UI/UX Design", icon: "🎨" },
                                    { name: "Network & Infrastructure", icon: "🌐" },
                                    { name: "Project Management", icon: "📋" }
                                ].map((committee, index) => (
                                    <li key={index}>
                                        <a
                                            href="#technical"
                                            className="flex items-center space-x-2 hover:text-purple-400 transition-colors group hover:translate-x-2 duration-300"
                                        >
                                            <span className="group-hover:scale-110 transition-transform animate-bounce" style={{ animationDelay: `${index * 0.1}s` }}>
                                                {committee.icon}
                                            </span>
                                            <span>{committee.name}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-medium text-sm bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent flex items-center space-x-2">
                                <span className="animate-bounce">🔗</span>
                                <span>Quick Links</span>
                            </h4>
                            <ul className="space-y-2 text-xs text-gray-400">
                                {[
                                    { name: "About Us", href: "#home", icon: "🏠" },
                                    { name: "FAQ", href: "#faq", icon: "❓" },
                                    { name: "Join CIS Team", href: "#join", icon: "🚀" },
                                    { name: "Events", href: "#", icon: "📅" },
                                    { name: "Resources", href: "#", icon: "📚" }
                                ].map((link, index) => (
                                    <li key={index}>
                                        <a
                                            href={link.href}
                                            className="flex items-center space-x-2 hover:text-green-400 transition-colors group hover:translate-x-2 duration-300"
                                        >
                                            <span className="group-hover:scale-125 transition-transform animate-pulse" style={{ animationDelay: `${index * 0.2}s` }}>
                                                {link.icon}
                                            </span>
                                            <span>{link.name}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-medium text-sm bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent flex items-center space-x-2">
                                <span className="animate-pulse">📞</span>
                                <span>Contact</span>
                            </h4>
                            <ul className="space-y-2 text-xs text-gray-400">
                                {[
                                    { text: "cisteam@university.edu", icon: "📧" },
                                    { text: "Office Hours: Tue & Thu 2-4 PM", icon: "🕒" },
                                    { text: "Technology Building, Room 203", icon: "📍" }
                                ].map((contact, index) => (
                                    <li key={index} className="flex items-start space-x-2">
                                        <span className="animate-bounce" style={{ animationDelay: `${index * 0.3}s` }}>
                                            {contact.icon}
                                        </span>
                                        <span>{contact.text}</span>
                                    </li>
                                ))}
                                <li>
                                    <a
                                        href="#"
                                        className="flex items-center space-x-2 hover:text-pink-400 transition-colors group hover:scale-105 duration-300"
                                    >
                                        <span className="group-hover:scale-125 transition-transform animate-pulse">💬</span>
                                        <span>Discord Community</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="text-xs text-gray-400 flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
                            <span className="animate-spin">©</span>
                            <span>2025 CIS Team. All rights reserved.</span>
                        </div>
                        <div className="flex space-x-6 text-xs text-gray-400">
                            {["Privacy Policy", "Code of Conduct"].map((link, index) => (
                                <a
                                    key={link}
                                    href="#"
                                    className="hover:text-blue-400 transition-colors hover:-translate-y-1 duration-300"
                                >
                                    {link}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;