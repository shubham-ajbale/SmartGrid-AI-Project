import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders dashboard title", () => {
  render(<App />);
  const titleElement = screen.getByText(/Smart Grid Energy Dashboard/i);
  expect(titleElement).toBeInTheDocument();
});