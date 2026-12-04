import { render, screen } from "@testing-library/react";
import App from "../src/App";

describe("portfolio page", () => {
  it("renders the hero and social links", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /building the web/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /linkedin/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /github/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /contact/i })).toHaveAttribute("href", "mailto:szymon.malinowski@gmx.de");
  });
});
