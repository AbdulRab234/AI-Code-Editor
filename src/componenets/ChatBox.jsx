import { useState } from "react";
import axios from "axios";

function ChatBox({code, setCode}) {
  const [prompt,setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [fixedCode, setFixedCode] = useState("");
  const handleSend = async () => {
    try{
      const result = await axios.post("http://localhost:3000/api/ai",{
        prompt:prompt,
        code:code,
      });
      setResponse(result.data.Message);
      const aiResponse = result.data.Message;

      const codeMatch = aiResponse.match(/```(?:\w+)?\s*([\s\S]*?)```/);

      if (codeMatch) {
        setFixedCode(codeMatch[1].trim());
      }      
      setPrompt("");
    }catch (error){
      console.log("Error:", error);
      setResponse("Backend se connect nahi ho paya.");
    }

  };
  return (
    <aside className="relative z-10 w-80 h-full min-h-0 overflow-y-auto border-l border-slate-800 bg-slate-950 p-5 rounded-4xl">

      <div className="mb-6 rounded-2xl">
        <h2 className="font-semibold">
          🤖 AI Assistant
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Ask AI to understand, debug and improve your code.
        </p>
      </div>

      <div className="space-y-3">
        <div className="mb-5 rounded-xl border border-slate-800 bg-slate-900 p-3">
            <textarea
              value={prompt}
             onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask AI about your code..."
              className="h-24 w-full resize-none bg-transparent text-sm text-slate-300 outline-none placeholder:text-slate-600"
            />

            <button
           onClick={handleSend}
            className="mt-2 w-full rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
              Send to AI →
            </button>
        </div>
        {response && (
        <div className="mb-5 max-h-64 overflow-y-auto rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
          {fixedCode && (
          <button
              onClick={() => setCode(fixedCode)}
              className="mt-3 w-full rounded-lg bg-green-600 py-2 text-sm font-semibold text-white hover:bg-green-500"
            >
            Apply Fix to Editor
          </button>
          )}
          <p className="mb-2 text-xs font-semibold text-indigo-400">
            AI Response
          </p>

          <p className="text-sm leading-6 text-slate-300">
            {response}
          </p>
        </div>
      )}

        <button 
        onClick={() => setPrompt("Explain this code")}
        className="w-full rounded-lg border border-slate-800 bg-slate-900 p-3 text-left text-sm text-slate-300 hover:border-indigo-500">
          💡 Explain Code
        </button>

        <button 
        onClick={() => setPrompt("Find the bug in this code")}
        className="w-full rounded-lg border border-slate-800 bg-slate-900 p-3 text-left text-sm text-slate-300 hover:border-indigo-500">
          🐞 Find Bug
        </button>

        <button 
        onClick={() => setPrompt("Generate code for this requirement")}
        className="w-full rounded-lg border border-slate-800 bg-slate-900 p-3 text-left text-sm text-slate-300 hover:border-indigo-500">
          ✨ Generate Code
        </button>

        <button 
         onClick={() => setPrompt("Optimize this code for better time complexity and performance. Return the complete optimized code first, then give a short explanation.")}
         className="w-full rounded-lg border border-slate-800 bg-slate-900 p-3 text-left text-sm text-slate-300 hover:border-indigo-500">
          ⚡ Optimize Code
        </button>
        <button
          onClick={() => setPrompt("Review this code. Check code quality, readability, performance and suggest improvements. Keep the review short.")}
          className="w-full rounded-lg border border-slate-800 bg-slate-900 p-3 text-left text-sm text-slate-300 hover:border-indigo-500"
        >
       🔍Code Review
        </button>

      </div>

    </aside>
  );
}

export default ChatBox;