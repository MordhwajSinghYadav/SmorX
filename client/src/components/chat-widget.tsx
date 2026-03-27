import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { message: "Hi! I'm your AI assistant. How can I help you today?", isBot: true }
  ]);

  const chatMutation = useMutation({
    mutationFn: async ({ message }: { message: string }) => {
      const response = await apiRequest("POST", "/api/chat", {
        sessionId: "widget-session",
        message
      });
      return response.json();
    },
    onSuccess: (data) => {
      setChatHistory(prev => [...prev, { message: data.response, isBot: true }]);
    }
  });

  const handleSendMessage = () => {
    if (message.trim()) {
      setChatHistory(prev => [...prev, { message, isBot: false }]);
      chatMutation.mutate({ message });
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 w-80 h-96 glass-effect rounded-lg border border-[var(--ai-accent-blue)]/20 flex flex-col">
          <div className="p-4 border-b border-[var(--ai-secondary)] flex justify-between items-center">
            <h3 className="text-[var(--ai-light)] font-semibold">AI Assistant</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-[var(--ai-gray)] hover:text-[var(--ai-light)]"
            >
              <X size={16} />
            </Button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-3">
              {chatHistory.map((msg, index) => (
                <div key={index} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    msg.isBot 
                      ? 'bg-[var(--ai-accent-blue)] text-white' 
                      : 'bg-[var(--ai-secondary)] text-[var(--ai-light)]'
                  }`}>
                    {msg.message}
                  </div>
                </div>
              ))}
              {chatMutation.isPending && (
                <div className="flex justify-start">
                  <div className="bg-[var(--ai-accent-blue)] text-white px-3 py-2 rounded-lg text-sm">
                    Typing...
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="p-4 border-t border-[var(--ai-secondary)] flex">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1 ai-input text-sm"
            />
            <Button 
              onClick={handleSendMessage}
              disabled={chatMutation.isPending}
              size="sm"
              className="ml-2 bg-[var(--ai-accent-blue)] text-white hover:bg-blue-600"
            >
              <Send size={14} />
            </Button>
          </div>
        </div>
      )}
      
      <Button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full ai-button-primary shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <MessageCircle size={24} />
      </Button>
    </div>
  );
}
