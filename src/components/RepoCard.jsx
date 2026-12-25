function RepoCard({ repo }){
    return(
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 flex flex-col justify-between gap-3 hover:border-sky-500 transition">
            <div>
                <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-lg font-semibold text-sky-500 dark:text-sky-400 hover:underline break-all">
                    {repo.name}
                </a>

                <p className="text-slate-600 dark:text-slate-300 text-sm mt-2">{repo.description || "No description provided"}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-700">
                {repo.language && (<span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">{repo.language}</span>)}

                <span>⭐ {repo.stargazers_count}</span>
                <span>🍴 {repo.forks_count}</span>
            </div>
        </div>
    )
}

export default RepoCard;