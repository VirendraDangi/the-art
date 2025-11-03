import { X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";

interface Message {
  sender: "user" | "bot";
  text: string;
}

interface modelI{
    open :boolean,
    onClose :()=>void
}

const socket = io("http://localhost:3005", { withCredentials: true });

const Ai = ({open,onClose}:modelI) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    socket.on("message", (msg) => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: "bot", text: msg }]);
      scrollToBottom();
    });

    return () =>{ socket.off("message");
        socket.disconnect()
    }
    }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    socket.emit("message", input);
    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setInput("");
    setIsTyping(true);
    scrollToBottom();
  };

  return (
   <div>
   { open && <div className="fixed inset-0 flex justify-center items-center bg-black/40 backdrop-blur-sm p-4 z-40 overflow-auto">
  <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh]">
    
    {/* Header */}
    <div className="flex items-center justify-between bg-blue-50 px-6 py-4 border-b border-blue-200">
      <h2 className="text-xl font-semibold text-blue-600">Art AI</h2>
      <h2 onClick={() => onClose()} className="cursor-pointer">
        <X />
      </h2>
    </div>

    {/* Messages */}
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50 space-y-4">
      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`flex items-end ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
        >
          {msg.sender === "bot" && (
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-2">
              AI
            </div>
          )}
          <div
            className={`px-4 py-2 rounded-xl max-w-[70%] text-sm shadow ${
              msg.sender === "user"
                ? "bg-red-500 text-white rounded-br-none"
                : "bg-blue-500 text-white rounded-bl-none"
            }`}
          >
            {msg.text}
          </div>
          {msg.sender === "user" && (
            <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold ml-2">
              U
            </div>
          )}
        </div>
      ))}
      {isTyping && <div className="text-gray-500 text-sm italic">Art AI is typing...</div>}
      <div ref={messagesEndRef} />
    </div>

    {/* Input Section */}
    <div className="flex gap-3 p-6 bg-white border-t border-gray-200">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        placeholder="Type your message..."
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={sendMessage}
        className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition font-semibold"
      >
        Send
      </button>
    </div>
  </div>
</div>
}
   </div>
  );
};

export default Ai;
