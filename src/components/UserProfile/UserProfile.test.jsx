import { render, screen } from "@testing-library/react";
import UserProfile from "./UserProfile";

// Aqui simulamos o módulo inteiro "userService"
jest.mock("../../api/userService", () => ({
  getUser: jest.fn(), // cria função falsa
}));

import { getUser } from "../../api/userService";

describe("UserProfile", () => {
  it("exibe o nome do usuário retornado pela API", async () => {
    // Configura o mock para retornar um usuário fake
    getUser.mockResolvedValueOnce({ name: "Maria Fake" });

    render(<UserProfile />);

    // Primeiro deve aparecer o estado "Carregando..."
    expect(screen.getByText("Carregando...")).toBeInTheDocument();

    // Depois deve aparecer o nome mockado
    expect(await screen.findByText("Olá, Maria Fake!")).toBeInTheDocument();

    // Garantir que o mock foi chamado 1 vez
    expect(getUser).toHaveBeenCalledTimes(1);
  });
});
