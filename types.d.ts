export interface Message {
  datetime: string;
  message: string;
};

export type MessageWithoutTime = Omit<Message, "datetime">;