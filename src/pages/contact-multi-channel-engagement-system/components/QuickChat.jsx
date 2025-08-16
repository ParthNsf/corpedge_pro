import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      message: "Hi! I\'m here to help answer your questions about CorpEdge Pro services. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickQuestions = [
    "What services do you offer?",
    "How much do projects typically cost?",
    "What\'s your typical project timeline?",
    "Can you help with urgent projects?",
    "Do you offer ongoing support?",
    "How do I schedule a consultation?"
  ];

  const botResponses = {
    "What services do you offer?": "We offer digital transformation, web development, mobile apps, cloud migration, data analytics, cybersecurity, and strategic consulting. Would you like details about any specific service?",
    "How much do projects typically cost?": "Project costs vary based on scope and complexity. Most projects range from $25K to $500K+. We offer free consultations to provide accurate estimates based on your specific needs.",
    "What's your typical project timeline?": "Timelines depend on project complexity. Simple projects: 1-3 months, Medium projects: 3-6 months, Complex transformations: 6-12+ months. We always provide detailed timelines during consultation.",
    "Can you help with urgent projects?": "Yes! We have dedicated rapid response teams for urgent projects. We can often start within 48-72 hours for critical business needs. Let\'s discuss your timeline requirements.",
    "Do you offer ongoing support?": "Absolutely! We provide 24/7 support, maintenance packages, and long-term partnership agreements. Our support includes technical assistance, updates, and strategic guidance.",
    "How do I schedule a consultation?": "You can schedule a free consultation by filling out our form above, calling (555) 123-4567, or clicking 'Schedule Now' in this chat. We'll confirm within 2 hours!"
  };

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (message = inputMessage) => {
    if (!message?.trim()) return;

    const userMessage = {
      id: messages?.length + 1,
      type: 'user',
      message: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = botResponses?.[message] || 
        "Thanks for your question! For detailed information about this topic, I'd recommend scheduling a consultation with our experts. They can provide personalized answers based on your specific needs.";
      
      const botMessage = {
        id: messages?.length + 2,
        type: 'bot',
        message: botResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question) => {
    handleSendMessage(question);
  };

  const formatTime = (date) => {
    return date?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Chat Widget Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-primary hover:bg-primary/90 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
          aria-label="Open chat"
        >
          {isOpen ? (
            <Icon name="X" size={24} />
          ) : (
            <div className="relative">
              <Icon name="MessageCircle" size={24} />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse"></div>
            </div>
          )}
        </button>
      </div>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] h-[500px] bg-card rounded-2xl shadow-2xl border border-border z-50 flex flex-col animate-scale-in">
          {/* Chat Header */}
          <div className="bg-primary text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Icon name="Headphones" size={16} color="white" />
              </div>
              <div>
                <h3 className="font-semibold">Quick Support</h3>
                <p className="text-xs text-white/80">Usually responds in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <Icon name="Minimize2" size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages?.map((msg) => (
              <div
                key={msg?.id}
                className={`flex ${msg?.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    msg?.type === 'user' ?'bg-primary text-white rounded-br-sm' :'bg-surface text-foreground rounded-bl-sm'
                  }`}
                >
                  <p className="text-sm">{msg?.message}</p>
                  <p className={`text-xs mt-1 ${
                    msg?.type === 'user' ? 'text-white/70' : 'text-muted-foreground'
                  }`}>
                    {formatTime(msg?.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-surface text-foreground p-3 rounded-2xl rounded-bl-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages?.length === 1 && (
            <div className="p-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-3">Quick questions:</p>
              <div className="grid grid-cols-1 gap-2">
                {quickQuestions?.slice(0, 3)?.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="text-left text-xs p-2 bg-surface hover:bg-muted rounded-lg transition-colors text-foreground"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 border-t border-border">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e?.target?.value)}
                onKeyPress={(e) => e?.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputMessage?.trim()}
                className="w-10 h-10 bg-primary hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed text-white rounded-lg flex items-center justify-center transition-colors"
              >
                <Icon name="Send" size={16} />
              </button>
            </div>
            
            <div className="flex justify-center mt-3">
              <Button
                variant="outline"
                size="sm"
                iconName="Calendar"
                iconPosition="left"
                onClick={() => {
                  setIsOpen(false);
                  // Scroll to consultation form
                  document.querySelector('#consultation-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuickChat;