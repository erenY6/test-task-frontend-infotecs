import React, { useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { LoginForm } from "../../../features/auth/login-by-credentials";
import { useAuth } from "../../../app/providers/AuthProvider";

const Wrap = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
`;

export const LoginPage: React.FC = () => {
  const { isAuth } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (isAuth) nav("/users", { replace: true });
  }, [isAuth, nav]);

  return (
    <Wrap>
      <LoginForm />
    </Wrap>
  );
};
