import React, { useState, useEffect, useRef } from "react";
import { FaPaperPlane, FaRobot, FaUser, FaSpinner } from "react-icons/fa";
import { Product } from "../../Models/product";
import ProductCard from "../../components/Product/ProductCard";
import { ToastContainer, toast } from "react-toastify";
import LeftChat from "../../components/Search/Left-chat";
import { useChat } from "../../context/ChatContext";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { API_BASE_URL } from "../../consent/api";

interface ChatMessage {
  id: string;
  type: "user" | "system";
  content: string;
  timestamp: Date;
  products?: Product[];
  isTyping?: boolean;
}

interface SearchSuggestion {
  text: string;
  type: "recent" | "popular" | "category";
}

interface ChatResponse {
  code: number;
  message: string;
  data: {
    answer: string;
    reference: {
      chunks: any[]; // يمكنك تحديد نوع العناصر في chunks إذا كانت معروفة
    };
    audio_binary: any | null;
    id: string;
    session_id: string;
  };
}
// Mock data for suggestions and search results
const mockSuggestions: SearchSuggestion[] = [
  { text: "Oil filter for Chinese generator", type: "recent" },
  { text: "Hydraulic pump spare parts", type: "popular" },
  { text: "Drilling equipment maintenance tools", type: "category" },
  { text: "Production line sensors", type: "popular" },
];

const SmartSearchChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [secreanH, setSecreanH] = useState<number | undefined>(undefined);
  var response: ChatResponse[] = [];
  const [inputValue, setInputValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const socketRef = useRef<WebSocket | null>(null);
  const [key_conversation, setKeyConversation] = useState<string>("");
  const { Expanded, toggleExpanded } = useChat();
  const [steteConnection, setStateConection] = useState(true);

  const mutate = useMutation({
    mutationKey: ["mu"],
    mutationFn: () =>
      axios.post(API_BASE_URL + "/chat", {
        session_id: "5981926e6c7a11f0982d0242ac120003",
        question: "boot",
      }),
  });
  useEffect(() => {
    // Initial welcome message
    const welcomeMessage: ChatMessage = {
      id: "welcome",
      type: "system",
      content:
        "Welcome to Smart Product Search! Describe what you're looking for and I'll help you find it in our warehouses.",
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  useEffect(() => {
    socketRef.current = new WebSocket("ws://localhost:8000/ws/chat/");

    socketRef.current.onopen = async () => {
      console.log("✅ WebSocket مفتوح");
      setStateConection(true);
    };

    socketRef.current.onmessage = async (event) => {
      const data = JSON.parse(event["data"]);

      if (data["data"] != true) {
        // console.log(data);

        response.push(data);
      } else {
        setMessages((prev) => prev.filter((msg) => msg.id !== "typing"));
        setKeyConversation(response[response.length - 2].data.session_id);
        const userMessage: ChatMessage = {
          id: Date.now().toString(),
          type: "system",
          isTyping: false,
          content: response[response.length - 2].data.answer,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        response = [];
        setIsLoading(false);
      }
      console.log("📩 من السيرفر:");
    };

    socketRef.current.onclose = async () => {
      console.log("❌ WebSocket مغلق");
      setStateConection(false);
    };

    // socketRef.current.onmessage = (msg) =>{
    //   console.log(JSON.stringify(msg))
    // }
    return () => {
      socketRef.current?.close(); // إغلاق الاتصال عند الخروج من الصفحة
    };
  }, []);

  const sendMessage = (message: string) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ message }));
      setIsLoading(true);
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        type: "user",
        content: message,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      const typingMessage: ChatMessage = {
        id: "typing",
        type: "system",
        content: "",
        timestamp: new Date(),
        isTyping: true,
      };

      setMessages((prev) => [...prev, typingMessage]);
    } else {
      toast.error("Unexpceted error");
      console.warn("🚫 WebSocket غير جاهز للإرسال");
    }
    setInputValue("");
  };

  // const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  //   const statusConfig = getStatusConfig(product.status);

  //   return (
  //     <div className="bg-white rounded-lg border border-slate-200 p-3 hover:shadow-sm transition-shadow">
  //       <div className="flex items-start justify-between mb-2">
  //         <div className="flex items-center gap-2">
  //           <div className="p-1.5 bg-slate-100 rounded">
  //             {getLevelIcon(product.level)}
  //           </div>
  //           <div className="flex-1">
  //             <h4 className="font-medium text-slate-900 text-sm leading-tight">{product.name}</h4>
  //             <p className="text-xs text-slate-500 capitalize">{product.level}</p>
  //           </div>
  //         </div>
  //         <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${statusConfig.color} ${statusConfig.bgColor} ${statusConfig.borderColor}`}>
  //           {statusConfig.icon}
  //           <span className="ml-1">{product.status}</span>
  //         </span>
  //       </div>

  //       <div className="grid grid-cols-2 gap-3 mb-3">
  //         <div className="flex items-center gap-1.5">
  //           <FaWarehouse className="text-slate-400 text-xs" />
  //           <div>
  //             <p className="text-xs text-slate-500">Location</p>
  //             <p className="text-sm font-medium text-slate-900">{product.store}</p>
  //           </div>
  //         </div>
  //         <div className="flex items-center gap-1.5">
  //           <FaBoxes className="text-slate-400 text-xs" />
  //           <div>
  //             <p className="text-xs text-slate-500">Quantity</p>
  //             <p className="text-sm font-medium text-slate-900">{product.quantity} units</p>
  //           </div>
  //         </div>
  //       </div>

  //       <div className="flex items-center justify-between pt-2 border-t border-slate-100">
  //         <span className="text-xs text-slate-500">
  //           Added: {product.purchase_date}
  //         </span>
  //         <button
  //           onClick={() => handleProductView(product.id)}
  //           className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded hover:bg-blue-100 transition-colors"
  //         >
  //           <FaEye className="text-xs" />
  //           View Details
  //         </button>
  //       </div>
  //     </div>
  //   );
  // };

  useEffect(() => {
    setSecreanH(screen.height);
  }, []);

  function sendMessage2(message: string) {
    setIsLoading(true);
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: message,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const typingMessage: ChatMessage = {
      id: "typing",
      type: "system",
      content: "",
      timestamp: new Date(),
      isTyping: true,
    };

    setMessages((prev) => [...prev, typingMessage]);
    mutate.mutate();
  }
  useEffect(() => {
    if (mutate.data) {
      setMessages((prev) => prev.filter((msg) => msg.id !== "typing"));
      const data = mutate.data?.data;

      console.log(data["updated_answer"])
      const answer = data['updated_answer'].replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\r/g, '\r').replace(/\\w/g, '\w')
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        type: "system",
        isTyping: false,
        content: answer,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setInputValue("");
      setIsLoading(false);
    }
  }, [mutate.isSuccess]);

  return (
    <div className="flex h-full relative">
      {" "}
      {/* ✅ جعل كامل الشاشة */}
      <div className={` hidden lg:block`}>
        <LeftChat />
      </div>
      <div
        className={Expanded ? "absolute h-full z-999999" : "hidden"}
        style={{ top: -15, left: -15 }}
      >
        <LeftChat />
      </div>
      <div className="block lg:hidden">
        <button
          className=" absolute top-0 left-0 text-blue-800"
          onClick={() => toggleExpanded()}
        >
          <svg
            width="16"
            height="12"
            viewBox="0 0 16 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M0.583252 1C0.583252 0.585788 0.919038 0.25 1.33325 0.25H14.6666C15.0808 0.25 15.4166 0.585786 15.4166 1C15.4166 1.41421 15.0808 1.75 14.6666 1.75L1.33325 1.75C0.919038 1.75 0.583252 1.41422 0.583252 1ZM0.583252 11C0.583252 10.5858 0.919038 10.25 1.33325 10.25L14.6666 10.25C15.0808 10.25 15.4166 10.5858 15.4166 11C15.4166 11.4142 15.0808 11.75 14.6666 11.75L1.33325 11.75C0.919038 11.75 0.583252 11.4142 0.583252 11ZM1.33325 5.25C0.919038 5.25 0.583252 5.58579 0.583252 6C0.583252 6.41421 0.919038 6.75 1.33325 6.75L7.99992 6.75C8.41413 6.75 8.74992 6.41421 8.74992 6C8.74992 5.58579 8.41413 5.25 7.99992 5.25L1.33325 5.25Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
      <div
        className={`flex flex-col flex-1 bg-slate-50 overflow-y-auto h-svh `}
      >
        {" "}
        {/* ✅ flex-1 بدل flex-1/5 */}
        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-scroll px-6 py-4">
          {" "}
          {/* ✅ يتمدد لأقصى ارتفاع ممكن */}
          <div className="max-w-4xl mx-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex items-start gap-3 max-w-2xl ${
                    message.type === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === "user"
                        ? "bg-blue-500 text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {message.type === "user" ? (
                      <FaUser className="text-sm" />
                    ) : (
                      <FaRobot className="text-sm" />
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`rounded-lg px-4 py-3 ${
                      message.type === "user"
                        ? "bg-blue-500 text-white rounded-br-sm"
                        : "bg-white border border-slate-200 text-slate-900 rounded-bl-sm shadow-sm"
                    }`}
                  >
                    {message.isTyping ? (
                      <div className="flex items-center gap-2">
                        <FaSpinner className="animate-spin text-sm" />
                        <span className="text-sm">Searching...</span>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm leading-relaxed" style={{ whiteSpace: 'pre-line' }}>
                          {message.content}
                        </p>

                        {/* Product Results */}
                        {message.products && message.products.length > 0 && (
                          <div className="grid grid-cols-1 gap-3 mt-4">
                            {message.products.map((product) => (
                              <ProductCard key={product.id} product={product} />
                            ))}
                          </div>
                        )}
                      </>
                    )}

                    <div
                      className={`text-xs mt-2 opacity-70 ${
                        message.type === "user"
                          ? "text-blue-100"
                          : "text-slate-500"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
        {/* Suggestions */}
        {showSuggestions && messages.length <= 1 && (
          <div className="px-6 pb-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
                <h3 className="text-sm font-medium text-slate-900 mb-3">
                  Search suggestions:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mockSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion.text)}
                      className="text-left p-3 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            suggestion.type === "recent"
                              ? "bg-blue-400"
                              : suggestion.type === "popular"
                              ? "bg-green-400"
                              : "bg-purple-400"
                          }`}
                        />
                        <span className="text-sm text-slate-700">
                          {suggestion.text}
                        </span>
                      </div>
                      <span
                        className={`text-xs capitalize ${
                          suggestion.type === "recent"
                            ? "text-blue-500"
                            : suggestion.type === "popular"
                            ? "text-green-500"
                            : "text-purple-500"
                        }`}
                      >
                        {suggestion.type}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Input Area */}
        <div className="bg-white border-t border-slate-200 px-6 py-4 flex-shrink-0">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end gap-3">
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Describe what you're looking for..."
                  className={`w-full px-4 py-3 pr-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none `}
                  disabled={isLoading}
                />
              </div>
              <button
                // onClick={() => sendMessage(inputValue.trim())}
                onClick={() => sendMessage2(inputValue.trim())}
                disabled={!inputValue.trim() || isLoading}
                className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <FaSpinner className="animate-spin text-lg" />
                ) : (
                  <FaPaperPlane className="text-lg" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartSearchChat;
