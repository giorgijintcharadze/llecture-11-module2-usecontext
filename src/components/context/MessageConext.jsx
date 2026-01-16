import { createContext, useState } from "react";

export const MessageContext = createContext();

export function MessageProvider({ children }) {
  const [Message, SetMessage] = useState("hello from Context ✌️");

  return (
    <MessageContext.Provider value={{ Message, SetMessage }}>
      {children}
    </MessageContext.Provider>
  );
}
