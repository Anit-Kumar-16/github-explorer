import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Home(){
    const [username, setUsername] = useState("");
    const inputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    function handleSubmit(e){
        e.preventDefault();
        const cleaned = username.trim();
        if(!cleaned) return;
        navigate(`/user/${cleaned}`);
    }


    return(
        <div className="mt-12 text-center">
            <h1 className="text-3xl font-bold mb-2">Explore Any GitHub Profile</h1>
            <p className="text-slate-400 mb-6">Search by username to inspect profile stats and repositories.</p>

            <form onSubmit={handleSubmit} className="flex gap-3 max-w-lg mx-auto">
                <input
                ref={inputRef}
                type="text"
                placeholder="Enter GitHub Username (e.g. torvalds)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg focus:outline-none focus:border-sky-400 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />

                <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-sky-500 hover:bg-sky-600 font-semibold cursor-pointer"
                >
                  Search
                </button>
            </form>

            <div className="mt-6 flex justify-center gap-3 text-sm text-slate-400">
                <span>Try:</span>
                <Link to="/user/torvalds" className="text-sky-400 hover:underline">torvalds</Link>
                <Link to="/user/hiteshchoudary" className="text-sky-400 hover:underline">hiteshchoudary</Link>
                <Link to="/user/Anit-Kumar-16" className="text-sky-400 hover:underline">Anit-Kumar-16</Link>
            </div>
        </div>
    )
}

export default Home;