import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "./App";

// simple default tests to confirm that the testing framework is working
describe("something truthy and falsy", () => {
  it("accepts true to be true", () => {
    expect(true).toBe(true);
  });

  it("accepts false to be false", () => {
    expect(false).toBe(false);
  });
});

// rendering a component with MemoryRouter and saving to a variable to use in multiple tests
const renderApp = () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
};

// finding an element by its role, checking its text content, and checking its attributes
describe("App component", () => {
  it("renders the correct heading", () => {
    renderApp();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Hello from the main page of the app!/i,
    );
  });

  it("renders a link to the sample page", () => {
    renderApp();
    expect(screen.getByRole("link", { name: /sample page/i })).toHaveAttribute(
      "href",
      "/sample",
    );
  });
});
