import { useState, useEffect } from "react";
import { useParams, Link, useFetcher } from "react-router-dom";
import RepoCard from "../components/RepoCard";

function UserProfile({bookmarks, onToggleBookmark}){
    const { username } = useParams();
    const [user, setUser] = useState(null);
    const[repos, setRepos] = useState([]);
    const [selectedLanguage, setSelectedLanguage] = useState("All");
    const [sortBy, setSortBy] = useState("updated");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchProfile(){
            setLoading(true);
            setError(null);
            setSelectedLanguage("All");
            setSortBy("updated");

            try{
                const [userRes, reposRes] = await Promise.all([fetch(`https://api.github.com/users/${username}`), fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30`),]);
                if(userRes.status === 404) throw new Error("User not found");
                if(userRes.status === 403 || reposRes.status === 403) throw new Error("GitHub API rate limit reached (60/hour). Try later.");
                if(!userRes.ok || !reposRes.ok) throw new Error("Failed to load profile");
        
                const [userData, reposData] = await Promise.all([userRes.json(),reposRes.json()]);
                setUser(userData);
                setRepos(reposData);
            }catch(err){
                setError(err.message);
            }finally{
                setLoading(false);
            }
        }
        fetchProfile();
    }, [username]);

    if(loading) return<p className="text-slate-400">Loading profile...</p>;
    if(error){
        return(
            <div className="mt-8 text-center">
                <p className="text-red-400 text-lg mb-4">{error}</p>
                <Link to="/" className="text-sky-400 hover:underline">← Back to search</Link>
            </div>
        )
    }


    const isBookmarked = bookmarks.some((item) => item.login === user.login);

    const languages = ["All",...new Set(repos.map((r) => r.language).filter(Boolean))];
    const visibleRepos = repos.filter((r) => selectedLanguage === "All" || r.language === selectedLanguage)
    .sort((a,b) => sortBy === "stars"? b.stargazers_count - a.stargazers_count : new Date(b.updated_at) - new Date(a.updated_at));

    return(
        <div className="space-y-8">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6">
                <img
                    src={user.avatar_url}
                    alt={user.login}
                    className="w-28 h-28 rounded-full border-2 border-sky-400"
                />

                <div>
                    <h2 className="text-2xl font-bold">{user.name || user.login}</h2>
                    <p className="text-sky-400 mb-2">@{user.login}</p>
                    {user.bio && <p className="text-slate-600 dark:text-slate-300 mb-3">{user.bio}</p>}

                    <div className="flex gap-6 text-sm text-slate-600 dark:text-slate-300 mb-3">
                        <span><strong>{user.followers}</strong> Followers</span>
                        <span><strong>{user.following}</strong> Following</span>
                        <span><strong>{user.public_repos}</strong> Repos</span>
                    </div>


                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2">
                        <a
                            href={user.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm text-sky-400 hover:underline"
                        >
                            View on GitHub ⬈
                        </a>

                        <button onClick={() => onToggleBookmark(user)}
                            className={`px-4 py-1.5 rounded-lg text-sm font-medium cursor-pointer ${isBookmarked ? "bg-amber-500 text-slate-900 hover:bg-amber-400" : "bg-slate-200 text-slate-900 hover:bg-slate-300 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600"}`}
                        >{isBookmarked ? "Bookmarked 🟊" : "Bookmark ☆"}
                        </button>

                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold">Repositories ({visibleRepos.length})</h3>

                    <div className="flex flex-wrap gap-3">
                        <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)} className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm">
                            {languages.map((lang) => (
                                <option key={lang} value={lang}>{lang}</option>
                            ))}
                        </select>

                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm">
                            <option value="updated">Recently</option>
                            <option value="stars">Most Stars</option>
                        </select>
                    </div>
                </div>
                
                {repos.length === 0? (
                    <p className="text-slate-500 dark:text-slate-400">No public repositories found</p>) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {visibleRepos.map((repo) => (
                                <RepoCard key={repo.id} repo={repo} />
                            ))}
                        </div>    
                    ) }
            </div>
        </div>
    )
}

export default UserProfile;