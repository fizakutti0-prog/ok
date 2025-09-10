import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatMessages } from "@/components/chat/chat-messages";
import { ChatInput } from "@/components/chat/chat-input";
import { apiRequest } from "@/lib/queryClient";
import { Message, Image } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Chat() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [currentImage, setCurrentImage] = useState<{ id: string; name: string; url: string } | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch messages
  const { data: messages = [], isLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async ({ content, imageId }: { content: string; imageId?: string }) => {
      const response = await apiRequest("POST", "/api/messages", { content, imageId });
      return response.json();
    },
    onMutate: () => {
      setIsTyping(true);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      setCurrentImage(null);
      setIsTyping(false);
    },
    onError: (error) => {
      setIsTyping(false);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Clear chat mutation
  const clearChatMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", "/api/messages");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      toast({
        title: "Success",
        description: "Chat history cleared.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to clear chat history.",
        variant: "destructive",
      });
    },
  });

  // Upload image mutation
  const uploadImageMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("image", file);
      const response = await fetch("/api/images", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        throw new Error("Upload failed");
      }
      return response.json();
    },
    onSuccess: (image: Image) => {
      setCurrentImage({
        id: image.id,
        name: image.originalName,
        url: `/api/images/${image.id}`,
      });
      toast({
        title: "Success",
        description: "Image uploaded successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Get pic image mutation
  const getPicImageMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/pic-images/next");
      if (!response.ok) {
        throw new Error("Failed to get pic image");
      }
      return response.json();
    },
    onSuccess: (image: Image) => {
      setCurrentImage({
        id: image.id,
        name: image.originalName,
        url: `/api/images/${image.id}`,
      });
      // Automatically send the image
      sendMessageMutation.mutate({ content: "pic", imageId: image.id });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message === "Failed to get pic image" ? "No images found in pic folder" : "Failed to get pic image",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = (content: string, imageId?: string) => {
    sendMessageMutation.mutate({ content, imageId });
  };

  const handleClearChat = () => {
    if (confirm("Are you sure you want to clear the chat history?")) {
      clearChatMutation.mutate();
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Error",
        description: "Please select a valid image file.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Error",
        description: "Image size should be less than 5MB.",
        variant: "destructive",
      });
      return;
    }

    uploadImageMutation.mutate(file);
    event.target.value = "";
  };

  const handleRemoveImage = () => {
    setCurrentImage(null);
  };

  const handlePicImage = () => {
    getPicImageMutation.mutate();
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-robot text-white"></i>
          </div>
          <p className="text-muted-foreground">Loading chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ChatHeader onClearChat={handleClearChat} onImageUpload={handleImageUpload} onPicImage={handlePicImage} />
      <div className="flex-1 overflow-hidden">
        <ChatMessages messages={messages} isTyping={isTyping} />
        <div ref={messagesEndRef} />
      </div>
      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={sendMessageMutation.isPending || uploadImageMutation.isPending}
        currentImage={currentImage}
        onRemoveImage={handleRemoveImage}
      />
    </div>
  );
}
