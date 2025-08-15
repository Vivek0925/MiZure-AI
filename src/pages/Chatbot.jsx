import React, { useState, useRef, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Tesseract from "tesseract.js";
import { Paperclip } from "lucide-react";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export default function Chatbot() {
    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text:
                "Hello! I'm MiZure, your AI healthcare assistant. How can I help you today?",
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const typingTimerRef = useRef(null); // clear interval on unmount

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    useEffect(() => {
        return () => {
            // cleanup typing interval if component unmounts
            if (typingTimerRef.current) clearInterval(typingTimerRef.current);
        };
    }, []);

    // ---- Helpers ----
    const animateBotReply = useCallback((replyText) => {
        // add empty bot bubble
        setMessages((prev) => [...prev, { sender: "bot", text: "" }]);

        let i = 0;
        if (typingTimerRef.current) clearInterval(typingTimerRef.current);

        typingTimerRef.current = setInterval(() => {
            i++;
            setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = {
                    sender: "bot",
                    text: replyText.slice(0, i),
                };
                return updated;
            });
            if (i >= replyText.length) {
                clearInterval(typingTimerRef.current);
                typingTimerRef.current = null;
            }
        }, 25); // typing speed (ms per character)
    }, []);

    const getGeminiResponse = useCallback(async (text) => {
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            const prompt = `
You are MiZure, a friendly but concise AI healthcare assistant.
Always acknowledge the user's message naturally, then answer clearly in 2–4 sentences.
Stay mostly healthcare-focused, but it's okay to briefly respond to friendly chat.

User message: ${text}
`;
            const result = await model.generateContent(prompt);
            return result.response.text();
        } catch (err) {
            console.error("Gemini error:", err);
            return "Sorry, something went wrong. Please try again.";
        }
    }, []);

    // ---- Send text ----
    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = { sender: "user", text: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setLoading(true);

        try {
            const reply = await getGeminiResponse(input);
            setLoading(false); // hide "thinking" before typing starts
            animateBotReply(reply);
        } catch {
            setLoading(false);
            animateBotReply("Sorry, something went wrong. Please try again.");
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // ---- OCR flow ----
    const handleImageUpload = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // show file name + processing notice
        setMessages((prev) => [
            ...prev,
            { sender: "user", text: `📎 Uploaded: ${file.name}` },
        ]);
        setLoading(true);

        try {
            const { data } = await Tesseract.recognize(file, "eng");
            const extracted = (data?.text || "").trim();

            if (!extracted) {
                setLoading(false);
                animateBotReply(
                    "I couldn't read that image. Please try a clearer, well-lit photo."
                );
                return;
            }

            // Ask Gemini to interpret messy OCR from a prescription
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            const rxPrompt = `
You are MiZure, a helpful healthcare assistant.
The following text was extracted from a prescription using OCR, so it may be messy or misspelled.
Please interpret it and respond concisely (bullets OK, max ~4 lines). Include:
- Medicine name(s) and dosage(s) (best guess if unclear)
- Simple dosing instructions
- One key caution, if relevant

OCR text:
${extracted}
`;
            const result = await model.generateContent(rxPrompt);
            const reply = result.response.text();

            setLoading(false);
            animateBotReply(reply);
        } catch (err) {
            console.error("OCR/Gemini error:", err);
            setLoading(false);
            animateBotReply(
                "Sorry, I couldn't process that image. Please try again with a clearer photo."
            );
        } finally {
            // reset the file input so the same file can be reselected if needed
            event.target.value = "";
        }
    };

    // ---- UI ----
    return (
        <div className="min-h-screen flex flex-col bg-blue-50">
            <Navbar />

            <div className="flex justify-center items-center flex-1 p-4">
                <div className="bg-white flex flex-col w-full md:w-3/5 h-[80vh] shadow-lg rounded-lg overflow-hidden">
                    {/* Messages */}
                    <div className="flex-1 p-4 overflow-y-auto">
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`my-2 flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`px-4 py-2 rounded-lg max-w-xs whitespace-pre-wrap ${msg.sender === "user"
                                            ? "bg-blue-500 text-white"
                                            : "bg-gray-200 text-gray-800"
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="my-2 flex justify-start">
                                <div className="px-4 py-2 rounded-lg bg-gray-200 text-gray-800 italic">
                                    💭 MiZure is thinking...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="flex p-4 border-t items-center gap-2">
                        {/* Upload (left of input) */}
                        <label className="cursor-pointer p-2 bg-gray-200 rounded-lg hover:bg-gray-300">
                            <Paperclip size={20} />
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                            />
                        </label>

                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Type your message..."
                            rows={1}
                            className="flex-1 border rounded-lg px-4 py-2 outline-none resize-none"
                        />
                        <button
                            onClick={handleSend}
                            disabled={loading}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
