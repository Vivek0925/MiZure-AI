import React from "react";
import { Link } from "react-router-dom";

const Landing = () => {
    return (
        <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen flex flex-col">
            {/* Navbar */}
            <nav className="flex justify-between items-center p-6 shadow-md bg-white">
                <h1 className="text-2xl font-bold text-blue-600">MiZure</h1>
                <div className="space-x-6 hidden md:flex">
                    <a href="#features" className="text-gray-700 hover:text-blue-500 transition">
                        Features
                    </a>
                    <a href="#about" className="text-gray-700 hover:text-blue-500 transition">
                        About
                    </a>
                    <a href="#contact" className="text-gray-700 hover:text-blue-500 transition">
                        Contact
                    </a>
                </div>
                <Link to="/home">
                    <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">
                        Get Started
                    </button>
                </Link>
            </nav>

            {/* Hero Section */}
            <section className="flex flex-col md:flex-row items-center justify-center flex-1 px-10 md:px-20">
                <div className="flex-1 space-y-6 text-center md:text-left">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                        Your AI Healthcare Assistant
                    </h2>
                    <p className="text-lg text-gray-600">
                        Chat with our AI to get health tips, check symptoms, and read prescriptions instantly.
                    </p>
                    <Link to="/home">
                        <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">
                            Try MiZure Now
                        </button>
                    </Link>
                </div>
                <div className="flex-1 mt-10 md:mt-0">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/2966/2966489.png"
                        alt="Healthcare Illustration"
                        className="w-full max-w-sm mx-auto"
                    />
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-16 bg-white">
                <h3 className="text-3xl font-bold text-center mb-10">Features</h3>
                <div className="grid md:grid-cols-3 gap-10 px-6 md:px-20">
                    <div className="p-6 shadow-lg rounded-lg text-center hover:shadow-xl transition">
                        <h4 className="text-xl font-semibold mb-4">AI Chatbot</h4>
                        <p className="text-gray-600">
                            Ask any health question and get instant responses powered by Gemini AI.
                        </p>
                    </div>
                    <div className="p-6 shadow-lg rounded-lg text-center hover:shadow-xl transition">
                        <h4 className="text-xl font-semibold mb-4">Symptom Checker</h4>
                        <p className="text-gray-600">
                            Enter your symptoms to get probable conditions in seconds.
                        </p>
                    </div>
                    <div className="p-6 shadow-lg rounded-lg text-center hover:shadow-xl transition">
                        <h4 className="text-xl font-semibold mb-4">Prescription OCR</h4>
                        <p className="text-gray-600">
                            Upload prescriptions and get medicine details instantly.
                        </p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-blue-600 text-white text-center py-4">
                © {new Date().getFullYear()} MiZure. All rights reserved.
            </footer>
        </div>
    );
};

export default Landing;
