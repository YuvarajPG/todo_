import { useState } from "react";
import book from "./sketchbook.png";
import "./promt.css";

const App = () => {
    const [text, setText] = useState("");
    const [input, setInput] = useState([]);
    const [visible, isVisible] = useState(true);
    const userName = localStorage.getItem("username");

    window.onload = () => {
        localStorage.removeItem("login");
    };

    const inputFunction = () => {
        if (text.trim().length !== 0) {
            setInput((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    text,
                    completed: false,
                },
            ]);
            isVisible(false);
        }
    };

    const deleteFunction = (index) => {
        setInput((prev) => prev.filter((_, i) => i !== index));
    };

    const clearFunction = () => {
        if (input.length !== 0) {
            setInput([]);
        }
    };

    const completedFunction = (id) => {
        setInput((prev) =>
            prev.map((item, index) =>
                index === id
                    ? { ...item, completed: !item.completed }
                    : { ...item }
            )
        );
        console.log(id);
    };

    const editFunction = (id) => {
        id.target.contentEditable = true;
        autoFocus = true;
    };

    const [user, setUser] = useState("");
    function handleClick() {
        if (user.trim().length !== 0) {
            document.getElementById("promptBox").style.display = "none";
            setUser(user.trim());
            localStorage.setItem("login", false);
            localStorage.setItem("username", user.trim());
        }
    }

    return (
        <>
            <section className="flex justify-center items-center min-h-screen">
                <div className="flex flex-col items-center bg-blue-300 mx-2 w-75 rounded-2xl p-4">
                    <>
                        <p className="text-3xl font-bold text-center mt-2 relative -translate-x-3">
                            TODO
                            <img
                                src={book}
                                alt=""
                                width="30px"
                                className="absolute translate-x-23 top-0.5"
                            />
                        </p>
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="bg-white text-black  mt-5 mb-2 p-2 rounded-md ring-1 ring-green-400 placeholder-gray-500 focus:ring-green-600 flex outline-green-400"
                            placeholder="type here"
                        />
                        <div className="btn-grp flex gap-5 sm:gap-auto">
                            <button
                                onClick={inputFunction}
                                className="bg-green-600 hover:bg-green-400 rounded-2xl flex text-center items-center px-2 active:shadow-green-400 hover:shadow-green-700 py-2 transition-all shadow-2xs text-lg font-[450] cursor-pointer mt-2 "
                            >
                                SUBMIT
                            </button>

                            <button
                                onClick={clearFunction}
                                className="bg-red-600 hover:bg-red-400 rounded-2xl flex text-center items-center px-2 active:shadow-red-400 hover:shadow-red-700 py-2 transition-all shadow-2xs text-lg font-[450] cursor-pointer mt-2 "
                            >
                                CLEAR
                            </button>
                        </div>
                    </>

                    {visible && <p className="mt-4 text-3xl">Welcome {user}</p>}

                    <ul className="mt-4">
                        {input.map((item, index) => {
                            return (
                                <div
                                    className="flex gap-5 bg-gray-300 mt-2 max-w-80 min-w-50 justify-center m-5 rounded-2xl px-2 pt-2 pb-4"
                                    key={item.id}
                                >
                                    <li className="flex items-center flex-col">
                                        <p
                                            onClick={(e, id) =>
                                                editFunction(e, id)
                                            }
                                            className={
                                                item.completed
                                                    ? "line-through text-gray-400 font-semibold text-lg mb-4"
                                                    : "text-black font-semibold text-lg mb-4 "
                                            }
                                        >
                                            {item.text}
                                        </p>

                                        <div className="flex-row flex-nowrap  justify-center">
                                            <button
                                                onClick={() => {
                                                    deleteFunction(index);
                                                }}
                                                className="bg-cyan-600 hover:bg-cyan-400 active:bg-cyan-700 py-2 px-4 transition-all shadow-2xs active:shadow-cyan-400 hover:shadow-cyan-700 rounded-lg text-lg font-[450] cursor-pointer mx-2"
                                            >
                                                🗑️
                                            </button>

                                            <button
                                                onClick={() => {
                                                    completedFunction(index);
                                                }}
                                                className={
                                                    "bg-green-600 hover:bg-green-400 text-center items-center px-2 active:shadow-green-400 hover:shadow-green-700 py-2 transition-all shadow-2xs rounded-lg text-lg font-[450] cursor-pointer mt-2 w-15"
                                                }
                                            >
                                                ☑️
                                            </button>
                                        </div>
                                    </li>
                                </div>
                            );
                        })}
                    </ul>
                </div>
            </section>
            <div
                id="promptBox"
                className="prompt-box  flex justify-center items-center backdrop-blur h-screen w-screen bg-opacity-50 p-4 z-99 fixed"
            >
                <div className="flex-col rounded-lg justify-center items-center bg-white p-6 gap-4 flex shadow-2xl shadow-black">
                    <p id="promptText" className="text-black font-bold ">
                        Enter your name
                    </p>
                    <input
                        id="promptInput"
                        required
                        type="text"
                        className="bg-[#E5EBE7] ps-3 py-2 placeholder-black rounded-2xl outline-emerald-500 border-black border-2 max-[220px]:container text-black "
                        autoComplete="off"
                        placeholder="Guest"
                        value={user}
                        onChange={(e) => setUser(e.target.value)}
                    />
                    <button
                        className="bg-emerald-400 hover:bg-emerald-600 active:bg-emerald-800 text-black font-medium flex w-fit rounded-sm px-2 py-1 "
                        onClick={() => handleClick()}
                    >
                        OK
                    </button>
                </div>
            </div>
        </>
    );
};

export default App;
