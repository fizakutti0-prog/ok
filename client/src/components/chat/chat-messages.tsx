import { Message } from "@shared/schema";
import { format } from "date-fns";

interface ChatMessagesProps {
  messages: Message[];
  isTyping: boolean;
}

export function ChatMessages({ messages, isTyping }: ChatMessagesProps) {
  return (
    <div className="flex-1 max-w-4xl mx-auto p-4">
      <div className="space-y-4 mb-6 min-h-[calc(100vh-200px)] pb-20" data-testid="chat-messages-container">
        {/* Welcome Message */}
        {messages.length === 0 && (
          <div className="flex items-start space-x-3 message-enter">
            <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
              <i className="fas fa-robot text-white text-sm"></i>
            </div>
            <div className="chat-bubble-ai max-w-xs lg:max-w-md px-4 py-3 rounded-2xl rounded-tl-sm">
              <p className="text-foreground">
                Hello there! I'm your AI companion, ready to chat and connect with you. Feel free to share anything on your mind! 💕
              </p>
              <span className="text-xs text-muted-foreground mt-1 block">Just now</span>
            </div>
          </div>
        )}

        {/* Chat Messages */}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-3 message-enter ${
              message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
            data-testid={`message-${message.sender}-${message.id}`}
          >
            <div className={`w-8 h-8 ${
              message.sender === 'user' ? 'bg-primary' : 'gradient-bg'
            } rounded-full flex items-center justify-center flex-shrink-0`}>
              <i className={`fas ${
                message.sender === 'user' ? 'fa-user' : 'fa-robot'
              } text-white text-sm`}></i>
            </div>
            <div className={`${
              message.sender === 'user' 
                ? 'chat-bubble-user text-primary-foreground' 
                : 'chat-bubble-ai text-foreground'
            } max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
              message.sender === 'user' ? 'rounded-tr-sm' : 'rounded-tl-sm'
            }`}>
              {message.imageUrl && (
                <img 
                  src={message.imageUrl} 
                  alt="Shared image" 
                  className="w-full h-auto rounded-lg mb-2 max-w-xs"
                  data-testid={`image-${message.id}`}
                />
              )}
              <p className="whitespace-pre-wrap">{message.content}</p>
              <span className={`text-xs ${
                message.sender === 'user' 
                  ? 'text-primary-foreground/70' 
                  : 'text-muted-foreground'
              } mt-1 block`}>
                {format(new Date(message.timestamp), 'HH:mm')}
              </span>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-start space-x-3" data-testid="typing-indicator">
            <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
              <i className="fas fa-robot text-white text-sm"></i>
            </div>
            <div className="chat-bubble-ai max-w-xs lg:max-w-md px-4 py-3 rounded-2xl rounded-tl-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full typing-indicator"></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full typing-indicator" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full typing-indicator" style={{animationDelay: '0.4s'}}></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
