import { useContext, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from "./pages/Home.jsx";
import UserProfile from './pages/UserProfile.jsx';
import Bookmarks from './pages/Bookmarks';
import { ThemeContext } from './context/ThemeContent.jsx';


function App() {
  const {theme, toggleTheme} = useContext(ThemeContext);
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem("github-bookmarks");
    return saved? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("github-bookmarks",JSON.stringify(bookmarks));
  }, [bookmarks]);

  function toggleBookmark(user){
    setBookmarks((prev) => {
      const exists = prev.some((item) => item.login === user.login);
      if(exists){
        return prev.filter((item) => item.login !== user.login);
      }
      return[...prev,
        {
          login: user.login,
          name: user.name,
          avatar_url: user.avatar_url,
          followers: user.followers,
          public_repos: user.public_repos,
        },]
    })
  }



  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-white">
        <nav className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 px-6 py-4 flex items-center justify-between">
          <Link to="/" className='text-xl font-bold text-sky-400'>
            GitHub Explorer
          </Link>

          <div className='flex gap-6'>
            <Link to="/" className='hover:text-sky-400'>Home</Link>
            <Link to="/bookmarks" className='hover:text-sky-400'>Bookmarks ({bookmarks.length})</Link>

            <button onClick={toggleTheme} className="px-3 py-1 rounded-lg text-xs font-medium cursor-pointer bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700">
              {theme === "dark"? "☀️ Light": "🌙 Dark"}
            </button>
          </div>
        </nav>

        <main className='max-w-4xl mx-auto p-6'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/bookmarks' element={<Bookmarks bookmarks={bookmarks} onToggleBookmark={toggleBookmark} />} />
            <Route path='/user/:username' element={<UserProfile bookmarks={bookmarks} onToggleBookmark={toggleBookmark} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter >

  )
}

export default App
