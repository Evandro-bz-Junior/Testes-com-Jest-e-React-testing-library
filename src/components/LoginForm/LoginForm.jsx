 
import { useState } from "react";
import { isEmailValido } from "../../utils/isEmailValido";

export function LoginForm() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEmailValido(email) && senha.trim() !== "") {
            setMensagem("Login realizado com sucesso!");
        } else {
            setMensagem("Preencha os dados corretamente.");
        }
    };

    const isFormValido = isEmailValido(email) && senha.trim() !== "";

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                placeholder="Digite seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
            />
            <button type="submit" disabled={!isFormValido}>
                Enviar
            </button>
            {mensagem && <p>{mensagem}</p>}
        </form>
    );
}
