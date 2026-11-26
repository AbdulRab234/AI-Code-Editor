
import Sidebar from "../componenets/Sidebar";
import Editor from "../componenets/Editor";
import ChatBox from "../componenets/ChatBox";
import axios from "axios";
import { useState } from "react";

function EditorPage() {
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("");
  const [executionTime,setExecutionTime] = useState("");
  const [memory,setMemory] = useState("");
  const [language,setLanguage] = useState("cpp");
  const [customInput,setCustomInput] = useState("");

  const handleconvert = async () => {
    try {
      const result = await axios.post("http://localhost:3000/api/ai", {
        prompt: `Convert this code into ${language}. Return complete converted code inside a code block.`,
        code: code,
      })

      const convertedCode = result.data.Message;
      const codeOnly = convertedCode.match(/```(?:\w+)?\s*([\s\S]*?)```/);

      const finalCode = codeOnly
       ? codeOnly[1].trim()
       : convertedCode.trim().split("Explanation:")[0].trim();
       
      setCode(finalCode);

    }catch (error)
    {
      console.log("Execution Error:", error.response?.data || error.message);
    }
  };

  const handleRun = async () => {
    try {
      const result = await axios.post("http://localhost:3000/api/run", {
        code: code,
        stdin: customInput,
        language_id:
        language === "cpp" ? 54 :
        language === "java" ? 62 :
        language === "python" ? 71 : 63,
      });

      setOutput(
        result.data.stdout ||
        result.data.compile_output ||
        result.data.stderr ||
        result.data.status.description
      );
      setStatus(result.data.status.description);
      setExecutionTime(result.data.time);
      setMemory(result.data.memory);
    } catch (error) {
      console.log("Execution Error:", error);
      console.log("Judge0 Result:", result.data);
      setOutput("Code execution failed.");
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-950 text-white">

      <header className="flex h-16 items-center justify-between border-b border-slate-800 px-6">
        <h1 className="text-lg font-bold">
          ⚡ AI Code Editor
        </h1>

        <div className="flex gap-3">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="rounded-lg bg-slate-800 px-3 py-3 text-white"
          >
            <option value="cpp">c++</option>
            <option value="java">java</option>
            <option value="python">python</option>
            <option value="javascript">javScript</option>
          </select>
          <button
            onClick={handleRun}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm active:scale-95 transition-all duration-150 hover:bg-slate-700"
          >
            ▶ Run
          </button>
          <button
          onClick = {handleconvert}
          className="rounded-lg bg-slate-300 px-2 py-2 text-sm hover:bg-purple-700"
          >
          convert code
          </button>

          <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold">
            ✨ Ask AI
          </button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="min-h-0 flex-1">
            <Editor code={code} setCode={setCode} language = {language} />
          </div>

          <div className="h-40 shrink-0 overflow-y-auto border-t border-slate-700 bg-slate-950 p-4">
            <h2 className="mb-2 font-semibold text-green-400">
              Output
            </h2>
            <textarea
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Enter input here..."
              className="w-full h-16 mb-2 rounded bg-slate-800 p-2 text-white"
            />
            <div className="mb-2 flex gap-4 text-xs text-slate-400">
              <span>Status: {status || "Not run"}</span>
              <span>Time: {executionTime ? `${executionTime}s` : "--"}</span>
              <span>Memory: {memory ? `${memory} KB` : "--"}</span>
            </div>
            <button
            onClick={() => setOutput("")}
            className="rounded bg-slate-800 px-3 py-1 text-xs text-white hover:bg-slate-700"
            >
              Clear Button
            </button>

            <pre className="whitespace-pre-wrap text-sm">
              {output || "Run your code to see output"}
            </pre>
          </div>

        </div>

        <ChatBox code={code} setCode={setCode} />
      </div>
    </div>
  );
}

export default EditorPage;
