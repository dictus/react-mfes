import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "../App";

jest.mock("mfe_app/App", () => ({
  __esModule: true,
  default: () => <div data-testid="mfe-app">Mock MFE App</div>
}));

describe("Host App with lazy-loaded MFE", () => {
  it("renders the host app header", () => {
    render(<App />);
    expect(screen.getByText("Main App")).toBeInTheDocument();
  });

  it("renders the MFE", async () => {
    render(<App />);
    expect(await screen.findByTestId("mfe-app")).toBeInTheDocument();
  });
});
