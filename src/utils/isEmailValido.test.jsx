import { isEmailValido } from "./isEmailValido";

test("valida emails corretamente", () => {
  expect(isEmailValido("teste@email.com")).toBe(true);
  expect(isEmailValido("invalido.com")).toBe(false);
});