"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  Phone,
  Shield,
  Heart,
  MapPin,
  Volume2,
  Mic
} from "lucide-react";

interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: string;
  type?: 'text' | 'voice' | 'location';
}

interface AIChatProps {
  currentLanguage: "en" | "my";
  user?: {
    id?: string;
    name?: string;
  } | null;
}

const translations = {
  en: {
    title: "AI Emergency Assistant",
    placeholder: "Ask about earthquake safety, first aid, or need help...",
    emergency: "Emergency",
    emergencyWarning: "If this is a life-threatening emergency, call emergency services immediately:",
    quickActions: "Quick Actions",
    earthquakeSafety: "Earthquake Safety",
    firstAid: "First Aid",
    findShelter: "Find Shelter",
    mentalHealth: "Mental Health",
    contactVolunteer: "Contact Volunteer",
    typing: "AI is typing...",
    voiceInput: "Voice Input",
    send: "Send",
    emergencyNumber: "Emergency: 191"
  },
  my: {
    title: "AI အရေးပေါ်လက်ထောက်",
    placeholder: "ငလျင်လုံခြုံရေး၊ အရေးပေါ်ကယ်ဆယ်ရေး သို့မဟုတ် အကူအညီလိုအပ်ပါက မေးပါ...",
    emergency: "အရေးပေါ်",
    emergencyWarning: "အသက်ဘေးအန္တရာယ်ရှိသောအခြေအနေဖြစ်ပါက အရေးပေါ်ဝန်ဆောင်မှုများကို ခေါ်ဆိုပါ:",
    quickActions: "လျင်မြန်သောလုပ်ငန်းများ",
    earthquakeSafety: "ငလျင်လုံခြုံရေး",
    firstAid: "အရေးပေါ်ကယ်ဆယ်ရေး",
    findShelter: "ခိုလှုံရာရှာဖွေရန်",
    mentalHealth: "စိတ်ကျန်းမာရေး",
    contactVolunteer: "စေတနာ့ဝန်ထမ်းနှင့်ဆက်သွယ်ရန်",
    typing: "AI ရေးနေပါသည်...",
    voiceInput: "အသံဖြင့်ထည့်ရန်",
    send: "ပို့ရန်",
    emergencyNumber: "အရေးပေါ်: 191"
  }
};

export default function AIChat({ currentLanguage, user }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: currentLanguage === 'en' 
        ? "Hello! I'm your AI emergency assistant. I can help you with earthquake safety instructions, first aid guidance, mental health support, and connect you with emergency services. How can I help you today?"
        : "မင်္ဂလာပါ! ကျွန်ုပ်သည် သင့်အရေးပေါ် AI လက်ထောက်ဖြစ်ပါသည်။ ငလျင်လုံခြုံရေးညွှန်ကြားချက်များ၊ အရေးပေါ်ကယ်ဆယ်ရေးလမ်းညွှန်များ၊ စိတ်ကျန်းမာရေးပံ့ပိုးကူညီမှုနှင့် အရေးပေါ်ဝန်ဆောင်မှုများနှင့် ဆက်သွယ်ရန်ကူညီပေးနိုင်ပါသည်။ ကျွန်ုပ်ကိုဘယ်လိုကူညီပေးဆောင်နိုင်ပါသလဲ?",
      sender: 'ai',
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const t = translations[currentLanguage];

  const quickActions = [
    { 
      icon: Shield, 
      label: t.earthquakeSafety, 
      message: currentLanguage === 'en' 
        ? "What should I do during an earthquake?"
        : "ငလျင်လှုပ်ချိန်တွင် ဘာလုပ်သင့်သလဲ?" 
    },
    { 
      icon: Heart, 
      label: t.firstAid, 
      message: currentLanguage === 'en' 
        ? "How do I perform basic first aid?"
        : "အခြေခံပထမအကူအညီကို ဘယ်လိုလုပ်ဆောင်ရသလဲ?" 
    },
    { 
      icon: MapPin, 
      label: t.findShelter, 
      message: currentLanguage === 'en' 
        ? "Where can I find emergency shelters near me?"
        : "ကျွန်ုပ်နီးပါးရာတွင် အရေးပေါ်ခိုလှုံရာများကို ဘယ်လိုရှာမလဲ?" 
    },
    { 
      icon: Phone, 
      label: t.contactVolunteer, 
      message: currentLanguage === 'en' 
        ? "I need to contact emergency volunteers"
        : "ကျွန်ုပ်အရေးပေါ်စေတနာ့ဝန်ထမ်းများနှင့် ဆက်သွယ်ရန်လိုအပ်ပါသည်" 
    }
  ];

  const handleSendMessage = async (messageContent: string) => {
    if (!messageContent.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: messageContent,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageContent,
          language: currentLanguage,
          userId: user?.id
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const aiMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          content: data.message,
          sender: 'ai',
          timestamp: data.timestamp
        };

        setMessages(prev => [...prev, aiMessage]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: currentLanguage === 'en' 
          ? "I'm sorry, I'm having trouble connecting right now. Please try again or call emergency services if you need immediate help."
          : "တောင်းပန်ပါသည်၊ ယခုအချိန်တွင် ဆက်သွယ်ရန်အခက်အခဲရှိနေပါသည်။ ကျေးဇူးပြုပြီး ပြန်လည်ကြိုးစားပါ သို့မဟုတ် ချက်ချင်းအကူအညီလိုအပ်ပါက အရေးပေါ်ဝန်ဆောင်မှုများကို ခေါ်ဆိုပါ။",
        sender: 'ai',
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(input);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageCircle className="h-5 w-5 text-purple-600" />
            <span>{t.title}</span>
            <Badge variant="outline" className="ml-auto">24/7</Badge>
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Emergency Warning */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Phone className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <p className="font-semibold text-red-900">{t.emergency}</p>
                <p className="text-red-700 text-sm">{t.emergencyWarning}</p>
                <Button variant="destructive" size="sm" className="mt-2">
                  <Phone className="h-4 w-4 mr-2" />
                  {t.emergencyNumber}
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="flex flex-col items-center space-y-1 h-auto py-3"
                  onClick={() => handleSendMessage(action.message)}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-xs">{action.label}</span>
                </Button>
              );
            })}
          </div>

          {/* Chat Messages */}
          <div className="border rounded-lg">
            <ScrollArea className="h-96 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-2 ${
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {message.sender === 'ai' && (
                      <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-purple-600" />
                      </div>
                    )}
                    
                    <div
                      className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>

                    {message.sender === 'user' && (
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-blue-600" />
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-start space-x-2">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                      <p className="text-sm">{t.typing}</p>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Input Area */}
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Mic className="h-4 w-4" />
            </Button>
            
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t.placeholder}
              className="flex-1"
              disabled={isLoading}
            />
            
            <Button 
              onClick={() => handleSendMessage(input)}
              disabled={isLoading || !input.trim()}
              size="sm"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}