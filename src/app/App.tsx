import React from "react";
import { AppRouter } from "./router";
import { AuthProvider } from "./providers/AuthProvider";

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
};
