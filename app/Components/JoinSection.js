import React from 'react';
import Image from 'next/image';

const JoinSection = () => {
    return (
        <section id="join" className="py-20 relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-gradient-to-br from-blue-500/10 to-transparent animate-pulse"></div>
                <div className="absolute bottom-1/3 right-1/3 w-72 h-72 rounded-full bg-gradient-to-br from-purple-500/10 to-transparent animate-bounce"></div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center space-y-6 mb-20">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent animate-pulse p-5">
                        🚀 Join Avengers Team
                    </h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Ready to take the next step in your technology journey? Join our community of
                        learners, innovators, and future technology leaders.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start text-amber-50">
                    <div className="space-y-8">
                        {/* Hero Image */}
                        <div className="aspect-video rounded-2xl overflow-hidden relative hover:scale-105 transition-transform duration-300">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 via-transparent to-purple-500/30 z-10"></div>
                            <Image
                                src="https://images.unsplash.com/photo-1646579886741-12b59840c63f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWJyYW50JTIwdGVjaG5vbG9neSUyMHRlYW18ZW58MXx8fHwxNzU3NDU3MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                                alt="Vibrant technology team collaboration"
                                width={1080}
                                height={607}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md rounded-lg p-3 border border-white/20">
                                <p className="text-sm font-medium text-white flex items-center space-x-2">
                                    <span className="animate-pulse">✨</span>
                                    <span>Applications Open Now!</span>
                                </p>
                            </div>
                        </div>

                        <div className="bg-black/40 backdrop-blur-md border border-white/20 rounded-lg p-6">
                            <div className="pb-6 border-b border-white/10">
                                <h3 className="text-lg font-semibold flex items-center space-x-2">
                                    <span className="animate-spin">⚙️</span>
                                    <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Application Process</span>
                                </h3>
                            </div>
                            <div className="pt-6 space-y-4">
                                {[
                                    { num: "1", title: "Submit Application", desc: "Complete the application form with your information and interests", icon: "📝" },
                                    { num: "2", title: "Application Review", desc: "Our team reviews applications and matches you with hero squads", icon: "🔍" },
                                    { num: "3", title: "Welcome & Orientation", desc: "Attend orientation and begin your Avengers Team journey", icon: "🎉" }
                                ].map((step, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start space-x-4 bg-black/40 backdrop-blur-md rounded-lg p-4 border border-white/10 hover:scale-105 hover:translate-x-1 transition-all duration-300"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                                            {step.num}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2 mb-1">
                                                <span className="animate-bounce">{step.icon}</span>
                                                <h4 className="font-medium text-sm text-amber-100">{step.title}</h4>
                                            </div>
                                            <p className="text-xs text-gray-400">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-medium bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">📞 Contact Information</h3>
                            <div className="space-y-3 text-sm">
                                {[
                                    { icon: "📧", label: "Email", value: "avengers.team@university.edu" },
                                    { icon: "🕒", label: "Office Hours", value: "Tuesdays & Thursdays 2-4 PM" },
                                    { icon: "📍", label: "Location", value: "Technology Building, Room 203" }
                                ].map((contact, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center space-x-3 bg-black/40 backdrop-blur-md rounded-lg p-3 border border-white/10 hover:scale-105 hover:translate-x-1 transition-all duration-300"
                                    >
                                        <span className="animate-pulse">{contact.icon}</span>
                                        <div>
                                            <span className="font-medium text-amber-100">{contact.label}:</span>
                                            <span className="text-white ml-2">{contact.value}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="holographic backdrop-blur-md rounded-xl p-6 border border-white/30 hover:scale-105 transition-transform duration-300">
                            <h3 className="font-medium mb-4 bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent flex items-center space-x-2">
                                <span className="animate-pulse">🌟</span>
                                <span>What to Expect</span>
                            </h3>
                            <ul className="space-y-3 text-sm text-white">
                                {[
                                    "Weekly squad meetings and collaborative mission work",
                                    "Skill-building workshops and technical training sessions",
                                    "Networking events and industry guest speaker presentations",
                                    "Mentorship opportunities and career development guidance"
                                ].map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start space-x-3"
                                    >
                                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0 animate-pulse" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div>
                        <div className="bg-black/40 backdrop-blur-md border border-white/20 rounded-lg p-6">
                            <div className="pb-6 border-b border-white/10">
                                <h3 className="text-lg font-semibold flex items-center space-x-2">
                                    <span className="animate-pulse">📋</span>
                                    <span className="bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent">Membership Application</span>
                                </h3>
                                <p className="text-sm text-gray-400 mt-2">Tell us about your interests and goals</p>
                            </div>
                            <div className="pt-6 space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2 hover:scale-105 transition-transform duration-300">
                                        <label htmlFor="firstName" className="text-sm font-medium text-amber-100">First Name *</label>
                                        <input
                                            id="firstName"
                                            placeholder="John"
                                            className="w-full p-2 text-sm bg-black/40 backdrop-blur-md border border-white/20 rounded-md focus:border-blue-500 text-white placeholder-gray-400"
                                        />
                                    </div>
                                    <div className="space-y-2 hover:scale-105 transition-transform duration-300">
                                        <label htmlFor="lastName" className="text-sm font-medium text-amber-100">Last Name *</label>
                                        <input
                                            id="lastName"
                                            placeholder="Doe"
                                            className="w-full p-2 text-sm bg-black/40 backdrop-blur-md border border-white/20 rounded-md focus:border-blue-500 text-white placeholder-gray-400"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 hover:scale-105 transition-transform duration-300">
                                    <label htmlFor="email" className="text-sm font-medium text-amber-100">University Email *</label>
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="john.doe@university.edu"
                                        className="w-full p-2 text-sm bg-black/40 backdrop-blur-md border border-white/20 rounded-md focus:border-purple-500 text-white placeholder-gray-400"
                                    />
                                </div>

                                <div className="space-y-2 hover:scale-105 transition-transform duration-300">
                                    <label htmlFor="year" className="text-sm font-medium text-amber-100">Academic Year</label>
                                    <select className="w-full p-2 text-sm border border-white/20 rounded-md bg-black/40 backdrop-blur-md focus:border-green-500 text-white">
                                        <option>Select your year</option>
                                        <option>Freshman</option>
                                        <option>Sophomore</option>
                                        <option>Junior</option>
                                        <option>Senior</option>
                                        <option>Graduate Student</option>
                                    </select>
                                </div>

                                <div className="space-y-2 hover:scale-105 transition-transform duration-300">
                                    <label htmlFor="major" className="text-sm font-medium text-amber-100">Major/Field of Study</label>
                                    <input
                                        id="major"
                                        placeholder="e.g., Computer Science, Information Systems"
                                        className="w-full p-2 text-sm bg-black/40 backdrop-blur-md border border-white/20 rounded-md focus:border-pink-500 text-white placeholder-gray-400"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-amber-100">Hero Squad Interests (select all that apply)</label>
                                    <div className="grid grid-cols-1 gap-3 p-4 bg-black/40 backdrop-blur-md border border-white/20 rounded-md">
                                        {[
                                            { name: "Backend Development", icon: "⚙️" },
                                            { name: "Frontend Development", icon: "💻" },
                                            { name: "UI/UX Design", icon: "🎨" },
                                            { name: "Data Science & ML", icon: "📊" },
                                            { name: "Cybersecurity", icon: "🛡️" },
                                            { name: "DevOps & Cloud", icon: "☁️" }
                                        ].map((committee, index) => (
                                            <label
                                                key={index}
                                                className="flex items-center space-x-3 text-sm bg-black/40 backdrop-blur-md rounded-lg p-2 border border-white/10 hover:border-blue-500/50 hover:scale-105 hover:translate-x-1 transition-all duration-300 cursor-pointer"
                                            >
                                                <input type="checkbox" className="rounded" />
                                                <span className="animate-pulse">{committee.icon}</span>
                                                <span>{committee.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2 hover:scale-105 transition-transform duration-300">
                                    <label htmlFor="experience" className="text-sm font-medium text-amber-100">Technical Experience (Optional)</label>
                                    <textarea
                                        id="experience"
                                        placeholder="Brief description of any relevant coursework, projects, or experience..."
                                        rows={3}
                                        className="w-full p-2 text-sm bg-black/40 backdrop-blur-md border border-white/20 rounded-md focus:border-blue-500 text-white placeholder-gray-400"
                                    />
                                </div>

                                <div className="space-y-2 hover:scale-105 transition-transform duration-300">
                                    <label htmlFor="goals" className="text-sm font-medium text-amber-100">Goals & Interests</label>
                                    <textarea
                                        id="goals"
                                        placeholder="What do you hope to achieve by joining Avengers Team? What areas of technology interest you most?"
                                        rows={3}
                                        className="w-full p-2 text-sm bg-black/40 backdrop-blur-md border border-white/20 rounded-md focus:border-purple-500 text-white placeholder-gray-400"
                                    />
                                </div>

                                <button className="w-full p-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-pink-500 hover:via-blue-500 hover:to-purple-500 border-0 rounded-md text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-blue-500/25">
                                    🚀 Submit Application
                                </button>

                                <p className="text-xs text-gray-400 text-center">
                                    Applications are reviewed on a rolling basis. You'll receive a response within 1-2 business days.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JoinSection;
