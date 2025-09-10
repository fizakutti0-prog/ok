import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, X } from "lucide-react";
import { useState, useRef } from "react";

interface ChatInputProps {
  onSendMessage: (message: string, imageId?: string) => void;
  disabled: boolean;
  currentImage: { id: string; name: string; url: string } | null;
  onRemoveImage: () => void;
}

export function ChatInput({ onSendMessage, disabled, currentImage, onRemoveImage }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (!message.trim() && !currentImage) return;
    
    onSendMessage(message.trim(), currentImage?.id);
    setMessage("");
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const autoResize = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-lg">
      <div className="max-w-4xl mx-auto">
        {/* Image Preview */}
        {currentImage && (
          <div className="mb-3" data-testid="image-preview">
            <div className="bg-secondary rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img 
                  src={currentImage.url} 
                  alt="Preview" 
                  className="w-12 h-12 object-cover rounded-lg"
                  data-testid="preview-image"
                />
                <span className="text-sm text-foreground" data-testid="preview-name">{currentImage.name}</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onRemoveImage}
                className="text-muted-foreground hover:text-foreground"
                data-testid="button-remove-image"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        <div className="flex items-end space-x-3">
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                autoResize();
              }}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="w-full pr-12 bg-secondary border border-border rounded-xl resize-none focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-colors min-h-[44px]"
              rows={1}
              disabled={disabled}
              data-testid="input-message"
            />
            <Button
              onClick={handleSend}
              disabled={disabled || (!message.trim() && !currentImage)}
              className="absolute right-2 bottom-2 p-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              size="sm"
              data-testid="button-send"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
