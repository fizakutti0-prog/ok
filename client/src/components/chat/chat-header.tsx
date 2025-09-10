import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2, Upload, Image } from "lucide-react";
import { Link } from "wouter";

interface ChatHeaderProps {
  onClearChat: () => void;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onPicImage: () => void;
}

export function ChatHeader({ onClearChat, onImageUpload, onPicImage }: ChatHeaderProps) {
  return (
    <div className="bg-card border-b border-border p-4 shadow-sm">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link href="/">
            <Button variant="ghost" size="sm" className="p-2 hover:bg-secondary rounded-lg transition-colors" data-testid="button-back-to-landing">
              <ArrowLeft className="h-4 w-4 text-muted-foreground" />
            </Button>
          </Link>
          <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center">
            <i className="fas fa-robot text-white"></i>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">AI Companion</h3>
            <p className="text-sm text-muted-foreground" data-testid="text-status">Online</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClearChat} 
            className="p-2 hover:bg-secondary rounded-lg transition-colors" 
            title="Clear Chat"
            data-testid="button-clear-chat"
          >
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onPicImage} 
            className="p-2 hover:bg-secondary rounded-lg transition-colors" 
            title="Send Pic"
            data-testid="button-pic"
          >
            <Image className="h-4 w-4 text-muted-foreground" />
          </Button>
          <label className="cursor-pointer">
            <Button variant="ghost" size="sm" className="p-2 hover:bg-secondary rounded-lg transition-colors" title="Upload Image" data-testid="button-upload-image">
              <Upload className="h-4 w-4 text-muted-foreground" />
            </Button>
            <input 
              type="file" 
              className="hidden" 
              accept="image/*" 
              onChange={onImageUpload}
              data-testid="input-image-upload"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
