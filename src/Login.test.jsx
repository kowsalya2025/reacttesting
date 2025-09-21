import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Login from "./Login";

test("renders login form", () => {
  render(<Login />);
  expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
  expect(screen.getByText("Login")).toBeInTheDocument();
});

test("shows error on wrong credentials", () => {
  render(<Login />);
  fireEvent.change(screen.getByPlaceholderText("Email"), {
    target: { value: "wrong@example.com" },
  });
  fireEvent.change(screen.getByPlaceholderText("Password"), {
    target: { value: "wrong" },
  });
  fireEvent.click(screen.getByText("Login"));
  expect(screen.getByText("Invalid credentials")).toBeInTheDocument();
});

test("calls onLogin with true on correct credentials", () => {
  const onLoginMock = jest.fn();
  render(<Login onLogin={onLoginMock} />);
  fireEvent.change(screen.getByPlaceholderText("Email"), {
    target: { value: "test@example.com" },
  });
  fireEvent.change(screen.getByPlaceholderText("Password"), {
    target: { value: "1234" },
  });
  fireEvent.click(screen.getByText("Login"));
  expect(onLoginMock).toHaveBeenCalledWith(true);
});
