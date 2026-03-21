import { UploadCloud } from "lucide-react";
import { useState } from "react";

const UploadZone = ({ docName, uploading, error, onUpload, onReplace }) => {
  const [mode, setMode] = useState("file"); // "file" | "text"
  const [text, setText] = useState("");

  if (docName) {
    return (
      <div className="bg-green-50 border rounded-lg p-3 mt-4 flex justify-between items-center">
        <div>
          <p className="text-sm font-medium">{docName}</p>
          <p className="text-xs text-gray-400">Ready</p>
        </div>
        <button onClick={onReplace} className="text-sm text-blue-500">
          Replace
        </button>
      </div>
    );
  }

  return (
    <div className="mt-4 border rounded-xl p-4 bg-white">

      {/* Toggle */}
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setMode("file")}
          className={`px-3 py-1 text-sm rounded ${
            mode === "file" ? "bg-blue-500 text-white" : "bg-gray-100"
          }`}
        >
          File
        </button>
        <button
          onClick={() => setMode("text")}
          className={`px-3 py-1 text-sm rounded ${
            mode === "text" ? "bg-blue-500 text-white" : "bg-gray-100"
          }`}
        >
          Text
        </button>
      </div>

      {/* FILE MODE */}
      {mode === "file" && (
        <div
          onClick={() => document.getElementById("fileInput").click()}
          className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50"
        >
          <input
            id="fileInput"
            type="file"
            hidden
            onChange={(e) =>
              onUpload({ file: e.target.files[0], text: null })
            }
          />

          <UploadCloud className="mx-auto mb-2" />
          <p className="text-sm text-gray-600">
            Click or drag file to upload
          </p>
        </div>
      )}

      {/* TEXT MODE */}
      {mode === "text" && (
        <div className="flex flex-col gap-2">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here..."
            className="border rounded-lg p-2 text-sm min-h-[120px]"
          />

          <button
            onClick={() => onUpload({ file: null, text })}
            disabled={!text.trim()}
            className="bg-blue-500 text-white text-sm py-2 rounded disabled:opacity-50"
          >
            Submit Text
          </button>
        </div>
      )}

      {uploading && <p className="text-xs mt-2">Processing...</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
};

export default UploadZone;