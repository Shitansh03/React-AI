import React, { useEffect, useRef, useState } from "react";
import { URL } from "./API/api";
import RecentSearches from "./components/RecentSearches";
import QuestionAnswer from "./components/QuestionAnswer";

const App = () => {
  const [userQuestion, setUserQuestion] = useState("");
  const [askResult, setAskResult] = useState([]);
  const [recentHistory, setRecentHistory] = useState(JSON.parse(localStorage.getItem("history")));
  const [selectedHistory, setSelectedHistory] = useState("");
  const [loader, setLoader] = useState(false);
  const [darkMode, setDarkMode] = useState("dark");

  const scrollToAns = useRef();
  const textareaRef = useRef(null);

  const handleUserQuestionAndTextareaHeight = (e) => {
    const textarea = textareaRef.current;
    textarea.style.height = "auto"; // reset
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px"; // max 200px
    setUserQuestion(e.target.value);
  };

  const askQuestion = async () => {
    if (!userQuestion && !selectedHistory) return false;

    if (userQuestion) {
      if (localStorage.getItem("history")) {
        let history = JSON.parse(localStorage.getItem("history"));
        history = [...history, userQuestion];
        localStorage.setItem("history", JSON.stringify(history));
        setRecentHistory(history);
      } else {
        localStorage.setItem("history", JSON.stringify([userQuestion]));
        setRecentHistory([userQuestion]);
      }
    }

    const payloadData = userQuestion ? userQuestion : selectedHistory;
    const payload = {
      contents: [{ parts: [{ text: payloadData }] }],
    };

    setLoader(true);

    setUserQuestion("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    let response = await fetch(URL, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    response = await response.json();
    let aiAnswer = response.candidates[0].content.parts[0].text;
    aiAnswer = aiAnswer.split("* ");
    aiAnswer = aiAnswer.map((item) => item.trim());

    setAskResult([
      ...askResult,
      { type: "q", text: userQuestion ? userQuestion : selectedHistory },
      { type: "a", text: aiAnswer },
    ]);

    setTimeout(() => {
      scrollToAns.current.scrollTop = scrollToAns.current.scrollHeight;
    }, 500);

    setLoader(false);
  };

  const clearHistory = () => {
    localStorage.clear(recentHistory);
    setRecentHistory([]);
  };

  const isEnter = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      askQuestion();
    }
  };

  useEffect(() => {
    askQuestion();
  }, [selectedHistory]);

  useEffect(() => {
    if (darkMode == "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={darkMode === "dark" ? "dark" : "light"}>
      <div className="puraScreen grid grid-cols-5 h-screen w-screen text-center dark:text-white text-zinc-900">
        <select
          onChange={(event) => setDarkMode(event.target.value)}
          className="fixed bottom-0 p-4 dark:text-white text-zinc-900"
        >
          <option value={"dark"}>Dark</option>
          <option value={"light"}>Light</option>
        </select>

        <RecentSearches
          recentHistory={recentHistory}
          setRecentHistory={setRecentHistory}
          setSelectedHistory={setSelectedHistory}
        />

        <div className="sideKaPartRight col-span-4 h-screen flex flex-col break-words dark:bg-zinc-900 bg-gray-100 dark:text-white text-zinc-900">
          <div className="uprKaPart pb-2 mt-8 text-5xl bg-gradient-to-r from-green-400 to-indigo-800 bg-clip-text text-transparent">
            Hello user, Ask me Anything
          </div>

          {loader ? (
            <div role="status">
              <svg
                aria-hidden="true"
                className="inline w-10 h-10 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                  fill="currentColor"
                />
                <path
                  d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                  fill="currentFill"
                />
              </svg>
              <span className="sr-only">Loading...</span>
            </div>
          ) : null}

          {/* ✅ AI output section with proper text contrast */}
          <div ref={scrollToAns} className="container h-[550px] px-4 my-2 overflow-y-auto scrollbar-hide">
            <div>
              <ul className="text-zinc-900 dark:text-zinc-200">
                {askResult.map((item, index) => (
                  <QuestionAnswer key={index} item={item} index={index} />
                ))}
              </ul>
            </div>
          </div>

          {/* ✅ Input box with proper contrast */}
          <div className="nicheKaPart flex w-[600px] rounded-4xl border mx-auto mt-auto mb-8 bg-white dark:bg-zinc-800 border-gray-400 dark:border-zinc-700">
            <textarea
              value={userQuestion}
              ref={textareaRef}
              onKeyDown={isEnter}
              onChange={handleUserQuestionAndTextareaHeight}
              rows={1}
              placeholder="Ask me anything"
              className="w-full px-4 py-2 resize-none overflow-y-auto outline-none break-words scrollbar-hide rounded-4xl 
                         text-zinc-900 dark:text-zinc-200 bg-white dark:bg-zinc-800 
                         placeholder-gray-500 dark:placeholder-gray-400"
              style={{
                maxHeight: "200px",
                lineHeight: "1.5",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            />
            <button
              onClick={askQuestion}
              className="pr-7 pl-4 pb-0.5 cursor-pointer self-end text-zinc-900 dark:text-zinc-400"
            >
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
