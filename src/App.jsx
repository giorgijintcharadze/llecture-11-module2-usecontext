import React from "react";
import AnotherComponent from "./components/AnotherComponent";
import MessageComponent from "./components/messageComponent";
import { MessageProvider } from "./components/context/MessageConext";
import AuthPage from "./components/AuthPage";
import Header from "./components/Header";
import {
  AuthContext,
  CreateAuthContext,
} from "./components/context/AuthContext";

const App = () => {
  return (
    <div>
      <MessageProvider>
        <CreateAuthContext>
          <Header />
          <AuthPage />
          <AnotherComponent />
          <MessageComponent />
        </CreateAuthContext>
      </MessageProvider>
    </div>
  );
};

export default App;
