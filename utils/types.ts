export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface FileUploadPayload {
  file: File;
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  message: string;
  createdAt: string;
}

export interface ConversationDetails {
  id: string;
  title: string;
  messages: ChatMessage[];
}

export interface AskAIRequest {
  conversationId?: string;
  question: string;
}

export interface AskAIResponse {
  conversationId: string;
  answer: string;
}