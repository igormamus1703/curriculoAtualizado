import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Igor Mamus name somewhere on the page", () => {
  render(<App />);
  const nameElement = screen.getByText(/Igor Mamus dos Santos/i);
  expect(nameElement).toBeInTheDocument();
});
