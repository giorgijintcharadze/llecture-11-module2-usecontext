import { useContext } from "react";
import { MessageContext } from "./context/MessageConext";

const AnotherComponent = () => {
  const { Message, SetMessage } = useContext(MessageContext);

  const handlechange = () => {
    SetMessage("amother hello");
  };
  return (
    <div>
      <h3>this message is for anothermessage</h3>
      {Message}
      <button onClick={handlechange}>Change text </button>
    </div>
  );
};

export default AnotherComponent;
