import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "../../pages/login";
import { UsersPage } from "../../pages/users";
import { useAuth } from "../providers/AuthProvider";

const RequireAuth: React.FC<{ children: React.ReactElement }> = ({
  children,
}) => {
  const { isAuth } = useAuth();
  if (!isAuth) return <Navigate to="/login" replace />;
  return children;
};

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/users"
        element={
          <RequireAuth>
            <UsersPage />
          </RequireAuth>
        }
      />

      <Route path="*" element={<Navigate to="/users" replace />} />
    </Routes>
  );
};
