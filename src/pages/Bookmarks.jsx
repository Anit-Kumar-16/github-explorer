import { Link } from "react-router-dom";

function Bookmarks({bookmarks, onToggleBookmark}){
    if(bookmarks.length === 0){
        return(
            <div className="text-center mt-16 space-y-4">
                <h2 className="text-2xl font-bold">No Bookmarks Yet</h2>
                <p className="text-slate-400">Search for a GitHub developer and click Bookmark to save them here.</p>

                <Link to="/" className="inline-block bg-sky-500 hover:bg-sky-600 text-white px-5 py-2 rounded-lg text-sm font-medium">
                Go to Search
                </Link>
            </div>    
        )
    }

    return(
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Saved Bookmarks ({bookmarks.length})</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bookmarks.map((user) => (
                    <div key={user.login} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex items-center justify-between gap-4">

                        <div className="flex items-center gap-4">
                            <img
                                src={user.avatar_url}
                                alt={user.login}
                                className="w-14 h-14 rounded-full border border-sky-400"
                            />

                            <div>
                                <Link to={`/user/${user.login}`} className="font-semibold text-lg hover:text-sky-400">{user.name || user.login}</Link>
                                <p className="text-sm text-sky-500 dark:text-slate-400">@{user.login}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{user.followers} {user.followers === 1 ? "follower" : "followers"} ● {user.public_repos} {user.public_repos ===1 ? "repo" : "repos"}</p>
                            </div>

                        </div>

                        <button onClick={() => onToggleBookmark(user)} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-500/20 text-red-400 hover:bg-red-500/30 cursor-pointer">
                            Remove
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Bookmarks;