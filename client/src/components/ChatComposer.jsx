import { useRef, useState } from "react";

function ChatComposer({ onSendMessage, onUploadDocument, loading, uploading }) {
  const [question, setQuestion] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const extension = file.name.split(".").pop().toLowerCase();

    if (!["pdf", "txt"].includes(extension)) {
      event.target.value = "";
      return;
    }

    try {
      await onUploadDocument(file);
    } finally {
      event.target.value = "";
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!question.trim() || loading || uploading) return;

    onSendMessage(question.trim());
    setQuestion("");
  };

  return (
    <div className="border border-slate-200 rounded-2xl bg-white p-3 shadow-sm">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading || loading}
            className="w-10 h-10 rounded-full hover:bg-slate-100 text-2xl text-slate-600 disabled:opacity-50"
            aria-label="Upload PDF or TXT document"
          >
            +
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt"
            onChange={handleFileChange}
            disabled={uploading || loading}
            className="hidden"
          />

          <input
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={
              uploading
                ? "Uploading document..."
                : "Ask a question about your documents..."
            }
            disabled={loading || uploading}
            className="flex-1 min-w-0 outline-none text-slate-800 placeholder:text-slate-400"
          />

          <button
            type="submit"
            disabled={loading || uploading || !question.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full w-10 h-10 disabled:opacity-40"
            aria-label="Send question"
          >
            ↑
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatComposer;
