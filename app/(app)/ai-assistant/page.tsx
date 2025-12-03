import { ChatInterface } from "@/features/ai-assistant";

export default function AIAssistantPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">AI Assistant</h1>
        <p className="text-muted-foreground">
          Chat with the AI assistant to get help with your projects
        </p>
      </div>
      <ChatInterface />
    </div>
  );
}

