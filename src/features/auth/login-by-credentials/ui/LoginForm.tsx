import React, { useState } from "react";
import { Button, Input, notification } from "antd";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../model/useLoginMutation";
import { useAuth } from "../../../../app/providers/AuthProvider";

const Form = styled.div`
  width: 320px;
  display: grid;
  gap: 12px;
`;

export const LoginForm: React.FC = () => {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const nav = useNavigate();
  const { setToken } = useAuth();
  const loginMutation = useLoginMutation();

  const onSubmit = async () => {
    try {
      const data = await loginMutation.mutateAsync({ login, password });
      setToken(data.token); // localStorage + state
      nav("/users", { replace: true }); // редирект на пользователей
    } catch (e: any) {
      notification.error({
        message: "Ошибка авторизации",
        description: e?.message ?? "Неизвестная ошибка",
      });
    }
  };

  return (
    <Form>
      <Input
        placeholder="Логин"
        value={login}
        onChange={(e) => setLogin(e.target.value)}
      />
      <Input.Password
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button
        type="primary"
        onClick={onSubmit}
        loading={loginMutation.isPending}
        disabled={loginMutation.isPending} // блокируем при загрузке
      >
        Войти
      </Button>
    </Form>
  );
};
