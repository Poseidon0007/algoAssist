import { useState } from "react";
import { createSubmission, getSubmissionResult } from "../../services/judge";
import Editor from "@monaco-editor/react";

export default function EditorPanel({ problem }) {
  const [code, setCode] = useState("// write your code here");
  const [languageId, setLanguageId] = useState(54); // C++
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    setLoading(true);
    try {
      const token = await createSubmission(code, languageId, "");
      let result;
      let tries = 0;
      do {
        await new Promise((r) => setTimeout(r, 1000));
        result = await getSubmissionResult(token);
        tries++;
      } while (result.status.id <= 2 && tries < 10);

      if (result.stdout) setOutput(result.stdout);
      else if (result.stderr) setOutput(result.stderr);
      else if (result.compile_output) setOutput(result.compile_output);
      else setOutput("No output.");
    } catch (err) {
      console.error(err);
      setOutput("Execution error.");
    }
    setLoading(false);
  };

  return (
    <div>
      <select
        value={languageId}
        onChange={(e) => setLanguageId(Number(e.target.value))}
        className="mb-3 p-2 bg-gray-800 rounded"
      >
        <option value={54}>C++</option>
        <option value={71}>Python</option>
        <option value={62}>Java</option>
        <option value={63}>JS</option>
      </select>

      <div className="mb-4 rounded overflow-hidden border border-gray-700">
        <Editor
          height="400px"
          defaultLanguage="cpp"
          language={getMonacoLanguage(languageId)}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value)}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
          }}
        />
      </div>

      <button
        onClick={handleRun}
        disabled={loading}
        className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded"
      >
        {loading ? "Running..." : "Run Code"}
      </button>

      <div className="mt-4 p-3 bg-black rounded">
        <h2 className="font-semibold mb-2">Output:</h2>
        <pre>{output}</pre>
      </div>
    </div>
  );
}

// Helper to map Judge0 IDs to Monaco languages
function getMonacoLanguage(languageId) {
  switch (languageId) {
    case 54:
      return "cpp";
    case 71:
      return "python";
    case 62:
      return "java";
    case 63:
      return "javascript";
    default:
      return "cpp";
  }
}
