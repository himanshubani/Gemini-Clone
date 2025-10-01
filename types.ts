export type Message = {
  id: string;
  sender: "user" | "gemini";
  text?: string;
  image?: string;
  createdAt: number;
};

export type Chatroom = {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
};
