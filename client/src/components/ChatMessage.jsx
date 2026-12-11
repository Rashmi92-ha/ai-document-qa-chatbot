import SourceReferences from "./SourceReferences";

function ChatMessage({ message }) {
  const isUser = message.role === "user";
  const isDocument = message.role === "document";

  if (isDocument) {
    return (
      <div className="flex justify-start">
        <div className="bg-white border border-slate-200 rounded-xl p-4 max-w-sm shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-50 p-3 rounded-lg">
              <span className="text-2xl">
                {message.fileName.toLowerCase().endsWith(".pdf") ? "📕" : "📄"}
              </span>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-800 break-all">
                {message.fileName}
              </p>

              <p className="text-xs text-green-600 mt-1">✓ {message.content}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`p-4 rounded-xl ${
        isUser ? "bg-indigo-50 ml-10" : "bg-slate-100 mr-10"
      }`}
    >
      <p className="text-sm font-semibold text-slate-600 mb-2">
        {isUser ? "You" : "AI Assistant"}
      </p>

      <p className="text-slate-800 whitespace-pre-wrap leading-relaxed">
        {message.content}
      </p>

      {!isUser && message.sources?.length > 0 && (
        <SourceReferences sources={message.sources} />
      )}
    </div>
  );
}

export default ChatMessage;
