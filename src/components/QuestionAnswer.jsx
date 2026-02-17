import Answers from "./Answers";

function QuestionAnswer({ item, index }) {
  return (
    <div>
      <div key={index} className={item.type == "q" ? "flex justify-end" : ""}>
        {item.type == "q" ? (
          <li
            key={index}
            className="text-center mt-20 px-6 py-1 rounded-br-3xl rounded-bl-3xl rounded-tl-3xl max-w-1/2 
                       dark:bg-zinc-700 bg-gray-300 
                       dark:text-zinc-200 text-zinc-900 
                       dark:border-zinc-700 border border-gray-300"
          >
            <Answers ans={item.text} totalResult={1} index={index} type={item.type}/>
          </li>
        ) : (
          item.text.map((ansItem, ansIndex) => (
            <li
              key={ansIndex}
              className="text-left pl-5 pr-12 p-0.5 
                         dark:text-zinc-200 text-zinc-900"
            >
              <Answers
                ans={ansItem}
                totalResult={item.length}
                index={ansIndex}
              />
            </li>
          ))
        )}
      </div>
    </div>
  );
}
export default QuestionAnswer;
