import { AxiosResponse } from "axios";
import { api } from "./axios";

type LoginDto = { login: string; password: string };
type LoginResponse = { token: string };

export function loginRequest(dto: LoginDto): Promise<LoginResponse> {
  return api
    .request<LoginResponse>({
      url: "/login",
      method: "POST",
      data: dto,

      // adapter получает config — используем его, он уже правильного типа (с headers)
      adapter: (config) =>
        new Promise<AxiosResponse<LoginResponse>>((resolve, reject) => {
          setTimeout(() => {
            const ok = dto.login === "admin" && dto.password === "admin";

            if (ok) {
              resolve({
                data: { token: "any-token-string" },
                status: 200,
                statusText: "OK",
                headers: {}, // response headers можно оставить пустыми
                config, // <-- вот ключевое: НЕ {}, а настоящий config
              });
            } else {
              reject(new Error("Неверный логин или пароль"));
            }
          }, 2000);
        }),
    })
    .then((r) => r.data);
}
