// src/components/LoginForm.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import { LoginForm } from "./LoginForm";



describe('Testes do LoginForm', () => {
    test("botão deve iniciar desabilitado", () => {
        render(<LoginForm />);
        const botao = screen.getByRole("button", { name: /enviar/i });
        expect(botao).toBeDisabled();
    });

    test("habilita botão ao preencher email válido e senha", () => {
        render(<LoginForm />);

        const emailInput = screen.getByPlaceholderText(/digite seu email/i);
        const senhaInput = screen.getByPlaceholderText(/digite sua senha/i);
        const botao = screen.getByRole("button", { name: /enviar/i });

        fireEvent.change(emailInput, { target: { value: "teste@email.com" } });
        fireEvent.change(senhaInput, { target: { value: "123456" } });

        expect(botao).toBeEnabled();
    });

    test("exibe mensagem de sucesso ao enviar formulário válido", () => {
        render(<LoginForm />);

        const emailInput = screen.getByPlaceholderText(/digite seu email/i);
        const senhaInput = screen.getByPlaceholderText(/digite sua senha/i);
        const botao = screen.getByRole("button", { name: /enviar/i });

        fireEvent.change(emailInput, { target: { value: "teste@email.com" } });
        fireEvent.change(senhaInput, { target: { value: "123456" } });
        fireEvent.click(botao);

        expect(screen.getByText(/login realizado com sucesso/i)).toBeInTheDocument();
    });
})