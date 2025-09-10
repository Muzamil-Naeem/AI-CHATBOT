import { useState } from "react";
import axios from "axios";

function ChatBot({ setUserInfo }) {
    const [query, setQuery] = useState("");
    const [answer, setAnswer] = useState("");

    function ChangeQuery(e) {
        setQuery(e.target.value);
    }


    async function ChatBotForm(e) {
        e.preventDefault();

        setAnswer("loading...");

        try {
            const res = await axios.post(
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
                {
                    contents: [
                        {
                            parts: [
                                {
                                    text: `answer to this query: ${query}`,
                                },
                            ],
                        },
                    ],
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        "X-goog-api-key": "AIzaSyBHAOQRhKMON1JlaFpi5kRjwHFiQPvOybo",
                    },
                }
            );

            setAnswer(res.data.candidates[0].content.parts[0].text);
        } catch (err) {
            console.log(err);
            setAnswer("Oops! Something went wrong.");
        }
    }

    return (
        <form
            onSubmit={ChatBotForm}
            className="mx-auto mt-12 p-6 bg-black rounded-2xl shadow-lg w-140"
        >
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                💬 AI ChatBot
            </h2>

            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Write your query here..."
                    onChange={ChangeQuery}
                    className="w-full px-4 py-3 border rounded-xl border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition text-white"
                />
            </div>

            <div className="mb-4">
                <button
                    type="submit"
                    className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
                >
                    Submit
                </button>
            </div>

            {answer && (
                <div className="mt-6 p-4 bg-blue-50 rounded-xl text-gray-800 whitespace-pre-line">
                    {answer}
                </div>
            )}
        </form>
    );
}

export default ChatBot;
