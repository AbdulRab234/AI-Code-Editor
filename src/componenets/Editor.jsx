import MonacoEditor from "@monaco-editor/react";
import { useState } from "react";

function Editor({code,setCode,language}) {
 

  return (
    <main className="h-full w-full overflow-hidden bg-slate-900 p-6 flex flex-col">

      <div className="flex h-11 items-center border-b border-slate-800 bg-slate-950 px-4">
        <div className="flex h-full items-center gap-2 border-b-2 border-indigo-500 px-3 text-sm text-white">
          <span>⚛️</span>
          <span>App.jsx</span>
        </div>
      </div>

      <MonacoEditor
  height="100%"
  theme="vs-dark"
  language={
  language === "cpp" ? "cpp" :
  language === "java" ? "java" :
  language === "python" ? "python" : "javascript"
  }
  value={code}
  onChange={(value) => setCode(value)}
  options={{
    fontSize: 15,
    minimap: { enabled: false },
  }}
/>

    </main>
  );
}

export default Editor;