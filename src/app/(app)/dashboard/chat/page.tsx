"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Send, User, Bot, Brain, Users2, MessageSquare } from "lucide-react";
import { useState, useEffect, useRef } from 'react';
import { conversationSummary as aiConversationSummary } from '@/ai/flows/conversation-summary';
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/user-context";
import { Skeleton } from "@/components/ui/skeleton";

interface Message {
  id: string;
  sender: 'user' | 'other' | 'ai';
  text: string;
  timestamp: Date;
  avatar?: string;
  senderName?: string;
}

interface Conversation {
  id: string;
  participant: { name: string; avatar: string, dataAiHint: string };
  messages: Message[];
  summary?: string;
}

const mockConversations: Conversation[] = [
  { 
    id: '1', 
    participant: { name: 'Alice Investor', avatar: 'https://placehold.co/40x40.png?text=AI', dataAiHint: 'female investor' },
    messages: [
      { id: 'm1', sender: 'other', text: 'Hi there! Interested in learning more about your startup.', timestamp: new Date(Date.now() - 1000 * 60 * 5), avatar: 'https://placehold.co/40x40.png?text=AI', senderName: 'Alice Investor' },
      { id: 'm2', sender: 'user', text: 'Hello Alice! Happy to chat. We are Innovatech Solutions, an AI/ML company.', timestamp: new Date(Date.now() - 1000 * 60 * 3), senderName: 'Me' },
    ],
  },
  { 
    id: '2', 
    participant: { name: 'Bob Founder', avatar: 'https://placehold.co/40x40.png?text=BF', dataAiHint: 'male founder' },
    messages: [
      { id: 'm3', sender: 'other', text: 'Your HealthTech idea sounds promising.', timestamp: new Date(Date.now() - 1000 * 60 * 10), avatar: 'https://placehold.co/40x40.png?text=BF', senderName: 'Bob Founder' },
    ],
  },
];


export default function ChatPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(mockConversations[0]?.id || null);
  const [newMessage, setNewMessage] = useState("");
  const [isLoadingSummary, setIsLoadingSummary] = useState<Record<string,boolean>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !activeConversationId) return;
    const message: Message = {
      id: `m${Date.now()}`,
      sender: 'user',
      text: newMessage,
      timestamp: new Date(),
      senderName: user?.name || 'Me',
    };
    setConversations(prev => 
      prev.map(conv => 
        conv.id === activeConversationId 
          ? { ...conv, messages: [...conv.messages, message] } 
          : conv
      )
    );
    setNewMessage("");
  };

  const handleGetSummary = async (conversationId: string) => {
    const conversation = conversations.find(c => c.id === conversationId);
    if (!conversation || conversation.messages.length === 0) {
      toast({ title: "Error", description: "No messages in conversation to summarize.", variant: "destructive" });
      return;
    }
    
    setIsLoadingSummary(prev => ({...prev, [conversationId]: true}));
    const conversationText = conversation.messages.map(m => `${m.senderName || m.sender}: ${m.text}`).join("\n");
    
    try {
      const result = await aiConversationSummary({ conversation: conversationText });
      setConversations(prev => 
        prev.map(conv => 
          conv.id === conversationId 
            ? { ...conv, summary: result.summary } 
            : conv
        )
      );
      toast({ title: "Summary Generated", description: "AI summary created for this conversation." });
    } catch (error) {
      console.error("Error generating conversation summary:", error);
      toast({ title: "Error", description: "Failed to generate AI summary.", variant: "destructive" });
    } finally {
      setIsLoadingSummary(prev => ({...prev, [conversationId]: false}));
    }
  };
  
  const getInitials = (name?: string) => {
    if (!name) return "U";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase();
  };


  return (
    <div className="h-[calc(100vh-12rem)] md:h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-6">
      <Card className="w-full md:w-1/3 lg:w-1/4 shadow-lg flex flex-col">
        <CardHeader className="border-b">
          <CardTitle className="flex items-center gap-2"><Users2 /> Conversations</CardTitle>
        </CardHeader>
        <ScrollArea className="flex-grow">
          <CardContent className="p-0">
            {conversations.map(conv => (
              <Button
                key={conv.id}
                variant="ghost"
                className={`w-full justify-start p-4 rounded-none border-b ${activeConversationId === conv.id ? 'bg-muted' : ''}`}
                onClick={() => setActiveConversationId(conv.id)}
              >
                <Avatar className="h-9 w-9 mr-3">
                  <AvatarImage src={conv.participant.avatar} alt={conv.participant.name} data-ai-hint={conv.participant.dataAiHint} />
                  <AvatarFallback>{getInitials(conv.participant.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">{conv.participant.name}</p>
                  <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                    {conv.messages[conv.messages.length -1]?.text || "No messages yet"}
                  </p>
                </div>
              </Button>
            ))}
          </CardContent>
        </ScrollArea>
      </Card>

      <Card className="flex-1 shadow-lg flex flex-col">
        {activeConversation ? (
          <>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <Avatar className="h-10 w-10">
                     <AvatarImage src={activeConversation.participant.avatar} alt={activeConversation.participant.name} data-ai-hint={activeConversation.participant.dataAiHint}/>
                     <AvatarFallback>{getInitials(activeConversation.participant.name)}</AvatarFallback>
                   </Avatar>
                  <CardTitle>{activeConversation.participant.name}</CardTitle>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleGetSummary(activeConversation.id)}
                  disabled={isLoadingSummary[activeConversation.id]}
                >
                  {isLoadingSummary[activeConversation.id] ? <Skeleton className="h-4 w-4 rounded-full animate-spin mr-2" /> : <Brain className="mr-2 h-4 w-4" />}
                  AI Summary
                </Button>
              </div>
              {activeConversation.summary && (
                <CardDescription className="text-xs italic pt-2 bg-secondary/50 p-2 rounded-md mt-2">
                  <strong>AI Summary:</strong> {activeConversation.summary}
                </CardDescription>
              )}
            </CardHeader>
            <ScrollArea className="flex-grow p-6 space-y-4">
              {activeConversation.messages.map(msg => (
                <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender !== 'user' && (
                    <Avatar className="h-8 w-8">
                       <AvatarImage src={msg.avatar} alt={msg.senderName} data-ai-hint="user avatar" />
                       <AvatarFallback>{getInitials(msg.senderName)}</AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`p-3 rounded-lg max-w-[70%] ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-primary-foreground/70 text-right' : 'text-muted-foreground'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                   {msg.sender === 'user' && user && (
                    <Avatar className="h-8 w-8">
                       <AvatarImage src={`https://placehold.co/40x40.png?text=${getInitials(user.name)}`} alt={user.name || "Me"} data-ai-hint="profile picture" />
                       <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </ScrollArea>
            <CardFooter className="p-4 border-t">
              <div className="flex w-full items-center gap-2">
                <Input 
                  placeholder="Type your message..." 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                  <Send className="h-4 w-4" />
                  <span className="sr-only">Send</span>
                </Button>
              </div>
            </CardFooter>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-6">
            <MessageSquare size={48} className="mb-4" />
            <p className="text-lg">Select a conversation to start chatting.</p>
            <p className="text-sm">Or find new connections to message.</p>
          </div>
        )}
      </Card>
    </div>
  );
}
