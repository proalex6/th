import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders TreatHouse homepage", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: /TreatHouse/i })).toBeInTheDocument();
  expect(screen.getByText(/crafted for everyday cravings and special occasions/i)).toBeInTheDocument();
});
