import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="bg-blue-600 text-white shadow-md">
            <div className="px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold">MiZure</h1>
                <nav className="space-x-6">
                    <NavLink
                        to="/home"
                        className={({ isActive }) =>
                            `hover:underline ${isActive ? "font-bold underline" : ""}`
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/chatbot"
                        className={({ isActive }) =>
                            `hover:underline ${isActive ? "font-bold underline" : ""}`
                        }
                    >
                        Chatbot
                    </NavLink>
                    <NavLink
                        to="/profile"
                        className={({ isActive }) =>
                            `hover:underline ${isActive ? "font-bold underline" : ""}`
                        }
                    >
                        Profile
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}
