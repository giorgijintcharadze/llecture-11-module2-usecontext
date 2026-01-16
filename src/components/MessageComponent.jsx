import { useContext } from "react";
import { MessageContext } from "./context/MessageConext";

const MessageComponent = () => {
  const myMessage = useContext(MessageContext);

  console.log(myMessage);
  return <div>{myMessage.Message}</div>;
};

export default MessageComponent;
