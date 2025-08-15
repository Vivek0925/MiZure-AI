import React from "react";
import Navbar from "../components/Navbar";

export default function Home() {
    return (
        <div className="min-h-screen bg-blue-50">
            <Navbar />

            <div className="p-6">
                {/* User Profile Card */}
                <div className="bg-white rounded-lg shadow p-6 flex items-center space-x-4">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        alt="Profile"
                        className="w-16 h-16 rounded-full"
                    />
                    <div>
                        <h2 className="text-xl font-semibold">John Doe</h2>
                        <p className="text-gray-600">Age: 28 | Blood Group: O+</p>
                    </div>
                </div>

                {/* Daily Health Tips */}
                <h3 className="mt-8 mb-4 text-lg font-semibold">Daily Health Tips</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow">Drink at least 8 glasses of water daily.</div>
                    <div className="bg-white p-4 rounded-lg shadow">Take a 10-minute walk after each meal.</div>
                    <div className="bg-white p-4 rounded-lg shadow">Eat more fruits and vegetables.</div>
                    <div className="bg-white p-4 rounded-lg shadow">Get at least 7 hours of sleep every night.</div>
                    <div className="bg-white p-4 rounded-lg shadow">Limit your sugar intake.</div>
                </div>
            </div>
        </div>
    );
}
