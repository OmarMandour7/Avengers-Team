import React from 'react';
import Image from 'next/image';

const TechnicalSection = () => {
    const heroTeams = [
        {
            title: "Web Warriors",
            description: "Frontend and backend heroes assembling powerful web applications with cutting-edge technologies.",
            tasks: [
                "React & Next.js applications",
                "Node.js & Express backends",
                "Database architecture & APIs",
                "Progressive web applications"
            ],
            icon: "🕷️",
            gradient: "from-red-500 to-blue-600",
            image: "https://images.unsplash.com/photo-1753715613373-90b1ea010731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGNvZGluZyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTczNjQ4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            title: "Cyber Guardians",
            description: "Digital defenders protecting the realm from cyber threats and security vulnerabilities.",
            tasks: [
                "Ethical hacking & penetration testing",
                "Security architecture design",
                "Incident response & forensics",
                "Vulnerability assessment & training"
            ],
            icon: "🛡️",
            gradient: "from-blue-600 to-red-500",
            image: "https://images.unsplash.com/photo-1567881248445-83ead68a44d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjeWJlcnNlY3VyaXR5JTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NTc0NTcwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            title: "Data Avengers",
            description: "Wielding the power of data science and machine learning to predict and analyze the future.",
            tasks: [
                "Machine learning & AI models",
                "Data visualization & analytics",
                "Statistical modeling & forecasting",
                "Big data processing & insights"
            ],
            icon: "🧠",
            gradient: "from-red-500 to-white",
            image: "https://images.unsplash.com/photo-1740666387475-548de5c37691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGNvbG9yZnVsfGVufDF8fHx8MTc1NzQ1NzAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            title: "Design Heroes",
            description: "Crafting extraordinary user experiences that bridge the gap between human and technology.",
            tasks: [
                "User experience research & design",
                "Interface prototyping & testing",
                "Accessibility & inclusive design",
                "Brand identity & visual systems"
            ],
            icon: "🎨",
            gradient: "from-blue-600 to-white",
            image: "https://images.unsplash.com/photo-1637150899351-0ce1779710c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkaWVudCUyMGhvbG9ncmFwaGljJTIwZGVzaWdufGVufDF8fHx8MTc1NzQ1NzAyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            title: "Cloud Commandos",
            description: "Masters of infrastructure, deploying and scaling applications across the digital universe.",
            tasks: [
                "AWS, Azure & Google Cloud deployment",
                "DevOps & CI/CD pipelines",
                "Container orchestration with Docker/K8s",
                "Infrastructure as Code & monitoring"
            ],
            icon: "☁️",
            gradient: "from-white to-blue-600",
            image: "https://images.unsplash.com/photo-1691405414557-3e2ddcc0850f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwbGlnaHRzJTIwdGVjaHxlbnwxfHx8fDE3NTc0NTcwMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            title: "Mission Control",
            description: "Strategic leaders coordinating epic projects and ensuring our heroes work together seamlessly.",
            tasks: [
                "Agile project management & Scrum",
                "Team coordination & communication",
                "Risk assessment & mitigation",
                "Product strategy & roadmapping"
            ],
            icon: "⚡",
            gradient: "from-red-500 to-blue-600",
            image: "https://images.unsplash.com/photo-1646579886741-12b59840c63f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWJyYW50JTIwdGVjaG5vbG9neSUyMHRlYW18ZW58MXx8fHwxNzU3NDU3MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        }
    ];

    return (
        <section id="technical" className="py-20 relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-gradient-to-br from-red-500/10 to-transparent animate-pulse"></div>
                <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-gradient-to-br from-blue-500/10 to-transparent animate-bounce"></div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center space-y-6 mb-16">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent animate-pulse">
                        🦾 Hero Teams
                    </h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Our legendary hero teams provide specialized training and epic missions
                        across all domains of technology and digital innovation.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {heroTeams.map((team, index) => (
                        <div
                            key={index}
                            className="h-full bg-black/40 backdrop-blur-md border border-white/20 rounded-lg overflow-hidden group hover:scale-105 hover:-translate-y-2 transition-all duration-300"
                        >
                            {/* Committee Image */}
                            <div className="relative h-48 overflow-hidden">
                                <div className={`absolute inset-0 bg-gradient-to-br opacity-60 z-10 ${team.gradient}`}></div>
                                <Image
                                    src={team.image}
                                    alt={team.title}
                                    width={400}
                                    height={200}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 text-4xl z-20 animate-bounce">
                                    {team.icon}
                                </div>
                            </div>

                            <div className="p-6 flex flex-col h-full">
                                <h3 className={`text-xl font-bold mb-2 bg-gradient-to-r ${team.gradient} bg-clip-text text-transparent`}>
                                    {team.title}
                                </h3>

                                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                                    {team.description}
                                </p>

                                <div className="space-y-3 flex-1">
                                    <h4 className="text-sm font-medium text-red-400">Hero Powers:</h4>
                                    <ul className="space-y-2">
                                        {team.tasks.map((task, idx) => (
                                            <li key={idx} className="flex items-start space-x-2 text-xs">
                                                <div className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 bg-gradient-to-r ${team.gradient} animate-pulse`}></div>
                                                <span className="text-gray-400">{task}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button className={`w-full mt-4 px-4 py-2 text-xs text-white bg-gradient-to-r ${team.gradient} rounded-md hover:opacity-80 hover:scale-105 active:scale-95 transition-all duration-200`}>
                                    Join Team
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Hero Team Information */}
                <div className=" holographic backdrop-blur-md rounded-2xl p-12 border border-white/30 hover:scale-105 transition-transform duration-300">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
                                    🦾 Assemble with a Hero Team
                                </h3>
                                <p className="text-white">
                                    Each hero team provides intensive training, epic missions, and
                                    legendary mentorship that transforms you into a digital superhero.
                                    Heroes tackle world-changing challenges while developing extraordinary abilities
                                    and forming unbreakable bonds with fellow Avengers.
                                </p>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { icon: "🦾", title: "Hero Training", desc: "Transform your skills through real-world missions" },
                                    { icon: "🧠", title: "Legendary Mentors", desc: "Learn from experienced heroes and industry leaders" },
                                    { icon: "🤝", title: "Avengers Network", desc: "Connect with fellow heroes and industry champions" }
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start space-x-4 bg-black/40 backdrop-blur-md rounded-lg p-4 border border-white/10 hover:scale-105 hover:translate-x-1 transition-all duration-200"
                                    >
                                        <span className="text-2xl animate-bounce">{item.icon}</span>
                                        <div>
                                            <h4 className="font-medium text-sm text-cyan-400">{item.title}</h4>
                                            <p className="text-xs text-gray-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-6 py-2 text-white bg-gradient-to-r from-red-500 to-blue-600 hover:from-blue-600 hover:to-red-500 rounded-md hover:scale-105 active:scale-95 transition-all duration-200">
                                    Join Hero Team
                                </button>
                                <button className="px-6 py-2 border border-blue-500 text-blue-400 hover:bg-blue-500/20 rounded-md hover:scale-105 active:scale-95 transition-all duration-200">
                                    Team Details
                                </button>
                            </div>
                        </div>

                        <div className="aspect-[4/3] rounded-2xl overflow-hidden relative hover:scale-105 transition-transform duration-300">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 via-transparent to-purple-500/30 z-10"></div>
                            <Image
                                src="https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNoJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzQ1NjQ0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                                alt="Professional tech workspace"
                                width={600}
                                height={450}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md rounded-lg p-3 border border-white/20">
                                <p className="text-sm font-medium text-white">Join 120+ Active Members!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechnicalSection;
