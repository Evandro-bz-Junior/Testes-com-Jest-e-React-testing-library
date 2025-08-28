import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

// ---------- 1. Teste unitário de função (soma simples)
function soma(a, b) {
    return a + b;
}

describe('Testes do Counter', () => {


    test("soma retorna valor correto", () => {
        expect(soma(2, 3)).toBe(5);
        expect(soma(10, -5)).toBe(5);
    });

    // ---------- 2. Renderização inicial
    test("renderiza contador iniciando em 0", () => {
        render(<Counter />);
        expect(screen.getByText(/Contador: 0/i)).toBeInTheDocument();
    });

    // ---------- 3. Interação de incremento
    test("incrementa o contador ao clicar em +1", () => {
        render(<Counter />);
        fireEvent.click(screen.getByText("+1"));
        expect(screen.getByText(/Contador: 3/i)).toBeInTheDocument();
    });

    // ---------- 4. Interação de decremento
    test("decrementa o contador ao clicar em -1", () => {
        render(<Counter />);
        fireEvent.click(screen.getByText("-1"));
        expect(screen.getByText(/Contador: -1/i)).toBeInTheDocument();
    });

    // ---------- 5. Resetar valor
    test("reseta o contador ao clicar em Reset", () => {
        render(<Counter />);
        fireEvent.click(screen.getByText("+1"));
        fireEvent.click(screen.getByText("Reset"));
        expect(screen.getByText(/Contador: 0/i)).toBeInTheDocument();
    });
})