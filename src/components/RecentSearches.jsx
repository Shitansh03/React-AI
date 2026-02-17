function RecentSearches({ recentHistory, setRecentHistory, setSelectedHistory }) {

  const clearHistory = () => {
    localStorage.clear(recentHistory)
    setRecentHistory([])
  }

  return (
    <div>
      <div className="sideKaPartLeft col-span-1 h-screen dark:bg-zinc-800 bg-gray-400 dark:text-zinc-200 text-gray-900 break-words pt-5 text-2xl">
        <div className="flex justify-center gap-4">
          <h1 className="text-3xl py-2">Recent searches</h1>
          <button onClick={clearHistory} className="pt-2">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor">
              <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
            </svg>
          </button>
        </div>
        <ul className="text-left max-h-[80%] overflow-auto scrollbar-hide text-sm">
          {
            recentHistory && recentHistory.map((item, index) => (
              <li
                key={index}
                onClick={() => setSelectedHistory(item)}
                className="truncate cursor-pointer p-3 m-5 hover:text-lg rounded-3xl 
                           dark:bg-zinc-700 bg-gray-300 
                           dark:text-zinc-200 text-zinc-900 
                           hover:bg-zinc-600 hover:dark:bg-zinc-600 
                           hover:text-white hover:dark:text-zinc-100"
              >
                {item}
              </li>
            ))
          }
        </ul>
      </div>
    </div>
  )
}

export default RecentSearches
