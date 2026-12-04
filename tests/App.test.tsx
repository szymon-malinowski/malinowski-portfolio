import { fireEvent, render, screen } from "@testing-library/react";
import App from "../src/App";

jest.mock("../src/utils/supabase", () => ({
  supabase: { from: jest.fn(() => ({ insert: jest.fn().mockResolvedValue({ error: null }) })) },
}));

describe("portfolio contact form", () => {
  it("allows users to type into every contact field", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Szymon" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "szymon@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });

    expect(screen.getByLabelText("Name")).toHaveValue("Szymon");
    expect(screen.getByLabelText("Email")).toHaveValue("szymon@example.com");
    expect(screen.getByLabelText("Message")).toHaveValue("Hello");
  });

  it("links Get in touch to the contact form", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: /get in touch/i })).toHaveAttribute("href", "#contact");
  });
});
