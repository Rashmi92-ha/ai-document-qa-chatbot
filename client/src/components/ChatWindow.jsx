import { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import ChatComposer from "./ChatComposer";

const API_URL = "http://localhost:5000/api";

function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  // Automatically clear upload status after 3 seconds.
  useEffect(() => {
    if (!uploadMessage) return;

    const timer = setTimeout(() => {
      setUploadMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [uploadMessage]);

  const handleUploadDocument = async (file) => {
    const formData = new FormData();
    formData.append("document", file);

    try {
      setUploading(true);
      setUploadMessage("Uploading document...");

      const response = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Document upload failed.");
      }

      // Add the uploaded document to the conversation.
      setMessages((previous) => [
        ...previous,
        {
          role: "document",
          fileName: file.name,
          content: "Uploaded successfully",
        },
      ]);

      setUploadMessage("Document uploaded successfully!");
      return true;
    } catch (error) {
      setUploadMessage(error.message || "Something went wrong.");
      return false;
    } finally {
      setUploading(false);
    }
  };

  // Send a question to the RAG pipeline.
  const handleSendMessage = async (question) => {
    if (!question.trim() || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: question },
    ]);

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to get an answer.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: result.answer,
          sources: result.sources || [],
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: error.message || "Something went wrong.",
          sources: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-[65vh] bg-white rounded-xl shadow-sm p-4 sm:p-6">
      <div className="flex-1 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center text-center py-16">
            <h2 className="text-2xl font-semibold text-slate-800">
              AI Document Q&A
            </h2>

            <p className="text-slate-500 mt-2">
              Upload a document and ask questions about its content.
            </p>
          </div>
        )}
        {messages.map((message, index) => (
          <ChatMessage key={index} message={message} />
        ))}

        {loading && (
          <p className="text-sm text-indigo-600 animate-pulse">
            AI is thinking...
          </p>
        )}
      </div>

      {uploadMessage && (
        <p
          className="text-sm text-slate-600 mb-3"
          role="status"
          aria-live="polite"
        >
          {uploadMessage}
        </p>
      )}

      <ChatComposer
        onSendMessage={handleSendMessage}
        onUploadDocument={handleUploadDocument}
        loading={loading}
        uploading={uploading}
      />
    </div>
  );
}

export default ChatWindow;
