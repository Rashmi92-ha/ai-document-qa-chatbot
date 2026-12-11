import Header from "./components/Header";
import ChatWindow from "./components/ChatWindow";

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <main className="max-w-5xl mx-auto p-4 sm:p-6">
        <ChatWindow />
      </main>
    </div>
  );
}

export default App;
