import { useState } from "react";
import { Bot, Eye, TrendingUp, MessageCircle, Send, Upload, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function InteractiveDemos() {
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { message: "Hello! I'm Y-morX AI Assistant. How can I help you today?", isBot: true }
  ]);
  const [textToAnalyze, setTextToAnalyze] = useState("Our AI solutions have transformed our manufacturing process, resulting in 30% improved efficiency and significant cost savings.");
  const [analysisResults, setAnalysisResults] = useState({
    sentiment: "Positive",
    confidence: 92.4,
    topics: ["AI", "Manufacturing", "Efficiency"]
  });
  const [predictionData, setPredictionData] = useState([16, 24, 32, 28, 40, 36, 44, 32]);
  const [imageAnalysis, setImageAnalysis] = useState({
    objects: [
      { name: "Car (Vehicle)", confidence: 94.2 },
      { name: "Road", confidence: 87.8 }
    ]
  });

  const { toast } = useToast();

  const chatMutation = useMutation({
    mutationFn: async ({ message }: { message: string }) => {
      const response = await apiRequest("POST", "/api/chat", {
        sessionId: "demo-session",
        message
      });
      return response.json();
    },
    onSuccess: (data) => {
      setChatHistory(prev => [...prev, { message: data.response, isBot: true }]);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  });

  const textAnalysisMutation = useMutation({
    mutationFn: async ({ text }: { text: string }) => {
      const response = await apiRequest("POST", "/api/demo/text-analysis", { text });
      return response.json();
    },
    onSuccess: (data) => {
      setAnalysisResults(data);
      toast({
        title: "Analysis Complete",
        description: "Text analysis has been completed successfully."
      });
    }
  });

  const predictionMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/demo/prediction", {});
      return response.json();
    },
    onSuccess: (data) => {
      setPredictionData(data.dataPoints);
      toast({
        title: "Prediction Complete",
        description: `Prediction accuracy: ${data.accuracy.toFixed(1)}%`
      });
    }
  });

  const imageAnalysisMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/demo/image-analysis", {});
      return response.json();
    },
    onSuccess: (data) => {
      setImageAnalysis(data);
      toast({
        title: "Image Analysis Complete",
        description: "Image has been analyzed successfully."
      });
    }
  });

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatHistory(prev => [...prev, { message: chatMessage, isBot: false }]);
      chatMutation.mutate({ message: chatMessage });
      setChatMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <section id="demos" className="py-20 bg-[var(--ai-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ai-light)] mb-4">Interactive AI Demos</h2>
          <p className="text-[var(--ai-gray)] text-lg max-w-2xl mx-auto">
            Experience our AI capabilities through live demonstrations
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Chatbot Demo */}
          <div className="glass-effect rounded-xl p-6 border border-[var(--ai-accent-blue)]/20">
            <div className="flex items-center mb-4">
              <Bot className="text-[var(--ai-accent-blue)] text-2xl mr-3" size={24} />
              <h3 className="text-xl font-semibold text-[var(--ai-light)]">AI Chatbot Assistant</h3>
            </div>
            
            <div className="bg-[var(--ai-dark)] rounded-lg p-4 h-64 overflow-y-auto mb-4">
              <div className="space-y-3">
                {chatHistory.map((msg, index) => (
                  <div key={index} className={`flex ${msg.isBot ? 'items-start' : 'items-start justify-end'}`}>
                    <div className={`rounded-lg px-3 py-2 text-sm max-w-xs ${
                      msg.isBot 
                        ? 'bg-[var(--ai-accent-blue)] text-white' 
                        : 'bg-[var(--ai-secondary)] text-[var(--ai-light)]'
                    }`}>
                      {msg.message}
                    </div>
                  </div>
                ))}
                {chatMutation.isPending && (
                  <div className="flex items-start">
                    <div className="bg-[var(--ai-accent-blue)] text-white rounded-lg px-3 py-2 text-sm">
                      Thinking...
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex">
              <Input
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 ai-input rounded-l-lg"
              />
              <Button 
                onClick={handleSendMessage}
                disabled={chatMutation.isPending}
                className="bg-[var(--ai-accent-blue)] text-white px-4 py-2 rounded-r-lg hover:bg-blue-600 transition-colors"
              >
                <Send size={16} />
              </Button>
            </div>
          </div>
          
          {/* Image Recognition Demo */}
          <div className="glass-effect rounded-xl p-6 border border-[var(--ai-accent-purple)]/20">
            <div className="flex items-center mb-4">
              <Eye className="text-[var(--ai-accent-purple)] text-2xl mr-3" size={24} />
              <h3 className="text-xl font-semibold text-[var(--ai-light)]">Image Recognition</h3>
            </div>
            
            <div className="bg-[var(--ai-dark)] rounded-lg p-4 h-48 border-2 border-dashed border-[var(--ai-accent-purple)]/30 flex items-center justify-center mb-4">
              <div className="text-center">
                <Upload className="text-[var(--ai-accent-purple)] text-3xl mb-2 mx-auto" size={48} />
                <p className="text-[var(--ai-gray)] text-sm">Drop an image here or click to upload</p>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              {imageAnalysis.objects.map((obj, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-[var(--ai-light)] text-sm">{obj.name}</span>
                  <span className="text-[var(--ai-accent-purple)] text-sm">{obj.confidence}%</span>
                </div>
              ))}
            </div>
            
            <Button 
              onClick={() => imageAnalysisMutation.mutate()}
              disabled={imageAnalysisMutation.isPending}
              className="w-full bg-[var(--ai-accent-purple)] text-white py-2 rounded-lg hover:bg-purple-600 transition-colors"
            >
              {imageAnalysisMutation.isPending ? "Analyzing..." : "Analyze Image"}
            </Button>
          </div>
          
          {/* Data Prediction Demo */}
          <div className="glass-effect rounded-xl p-6 border border-[var(--ai-accent-green)]/20">
            <div className="flex items-center mb-4">
              <TrendingUp className="text-[var(--ai-accent-green)] text-2xl mr-3" size={24} />
              <h3 className="text-xl font-semibold text-[var(--ai-light)]">Predictive Analytics</h3>
            </div>
            
            <div className="bg-[var(--ai-dark)] rounded-lg p-4 h-48 mb-4">
              <div className="h-full flex items-end justify-between space-x-1">
                {predictionData.map((value, index) => (
                  <div
                    key={index}
                    className={`w-8 rounded-t transition-all duration-500 ${
                      index >= 6 ? 'bg-[var(--ai-accent-green)]/60 border-2 border-dashed border-[var(--ai-accent-green)] animate-pulse' : 'bg-[var(--ai-accent-green)]'
                    }`}
                    style={{ height: `${value}%` }}
                  />
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
              <div className="bg-[var(--ai-dark)] rounded-lg p-3">
                <div className="text-[var(--ai-gray)]">Accuracy</div>
                <div className="text-[var(--ai-accent-green)] text-xl font-semibold">96.7%</div>
              </div>
              <div className="bg-[var(--ai-dark)] rounded-lg p-3">
                <div className="text-[var(--ai-gray)]">Confidence</div>
                <div className="text-[var(--ai-accent-green)] text-xl font-semibold">94.2%</div>
              </div>
            </div>
            
            <Button 
              onClick={() => predictionMutation.mutate()}
              disabled={predictionMutation.isPending}
              className="w-full bg-[var(--ai-accent-green)] text-white py-2 rounded-lg hover:bg-green-600 transition-colors"
            >
              {predictionMutation.isPending ? "Predicting..." : "Run Prediction"}
            </Button>
          </div>
          
          {/* Text Analysis Demo */}
          <div className="glass-effect rounded-xl p-6 border border-[var(--ai-accent-blue)]/20">
            <div className="flex items-center mb-4">
              <MessageCircle className="text-[var(--ai-accent-blue)] text-2xl mr-3" size={24} />
              <h3 className="text-xl font-semibold text-[var(--ai-light)]">Text Analysis</h3>
            </div>
            
            <Textarea
              value={textToAnalyze}
              onChange={(e) => setTextToAnalyze(e.target.value)}
              className="w-full ai-input h-32 resize-none mb-4"
              placeholder="Enter text to analyze..."
            />
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-[var(--ai-light)] text-sm">Sentiment</span>
                <Badge className={`${
                  analysisResults.sentiment === 'Positive' ? 'bg-[var(--ai-accent-green)]' :
                  analysisResults.sentiment === 'Negative' ? 'bg-red-500' : 'bg-[var(--ai-accent-blue)]'
                } text-white`}>
                  {analysisResults.sentiment}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[var(--ai-light)] text-sm">Confidence</span>
                <span className="text-[var(--ai-accent-blue)] text-sm">{analysisResults.confidence}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[var(--ai-light)] text-sm">Key Topics</span>
                <div className="flex space-x-1">
                  {analysisResults.topics.map((topic, index) => (
                    <Badge key={index} className="bg-[var(--ai-accent-purple)] text-white text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            
            <Button 
              onClick={() => textAnalysisMutation.mutate({ text: textToAnalyze })}
              disabled={textAnalysisMutation.isPending}
              className="w-full bg-[var(--ai-accent-blue)] text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              {textAnalysisMutation.isPending ? "Analyzing..." : "Analyze Text"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
