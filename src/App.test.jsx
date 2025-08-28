import { render, screen } from "@testing-library/react";
import App from "./App";

test("renderiza o texto inicial", () => {
  render(<App />);
  expect(screen.getByText(/Vite \+ React/i)).toBeInTheDocument();
});
