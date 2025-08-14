
const ChatInterface = () => (
  <div className="relative z-10 w-full max-w-2xl mx-auto rounded-3xl overflow-hidden glass-card bg-white/15 border border-white/15 p-6 md:p-8 space-y-6 md:space-y-8 flex flex-col min-h-[180px] max-h-[350px] h-full">
    <h2 className="text-lg font-bold text-white mb-2">Music Chat (Ollama)</h2>
    <p className="text-white/70 text-sm mb-2">Chat with Ollama for metadata or music info.</p>
    {/* Chat UI and model selector goes here */}
    <div className="flex-1 flex flex-col gap-2 overflow-y-auto">
      {/* Messages */}
      <div className="flex-1 bg-black/10 rounded p-2 text-white/80 text-sm mb-2">(Chat messages...)</div>
      {/* Input */}
      <div className="flex gap-2">
        <input className="flex-1 rounded bg-white/20 px-2 py-1 text-white placeholder-white/60" placeholder="Ask about a song, artist, or playlist..." />
        <button className="rounded bg-gradient-to-r from-purple-400 to-pink-400 px-4 py-1 text-white font-bold">Send</button>
      </div>
    </div>
  </div>
);
export default ChatInterface;
