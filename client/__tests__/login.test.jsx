import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { setupServer } from "msw/node";
import SignUp from "../src/components/authentication/signup.jsx";
import { handlers } from "./handlers.js";
import AuthProvider from "../src/wrapper/AuthProvider.jsx";
import Login from "../src/components/authentication/login.jsx";

const server = setupServer(...handlers);

beforeAll(() => {
  server.listen();
  server.events.on("request:start", ({ request }) => {
    console.log("Outgoing:", request.method, request.url);
  });
});
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe("Authentication Components", () => {
  window.alert = vi
    .fn()
    .mockImplementation(() => console.log("There was an alert"));

  test("Sign Up", async () => {
    window.alert.mockClear();
    render(
      <MemoryRouter initialEntries={["/signup"]}>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );
    await userEvent.type(screen.getByLabelText("*Username:"), "Testing");
    expect(screen.getByLabelText("*Username:")).toHaveValue("Testing");

    await userEvent.type(screen.getByLabelText("*Email:"), "Testing@gmail.com");
    expect(screen.getByLabelText("*Email:")).toHaveValue("Testing@gmail.com");

    await userEvent.type(screen.getByLabelText("*Password:"), "55555");
    expect(screen.getByLabelText("*Password:")).toHaveValue("55555");

    await userEvent.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(window.alert).toHaveBeenCalledTimes(1);

    await userEvent.type(screen.getByLabelText("Telegram:"), "TestTelegram");
    expect(screen.getByLabelText("Telegram:")).toHaveValue("TestTelegram");

    await userEvent.type(screen.getByLabelText("Course:"), "TestCourse");
    expect(screen.getByLabelText("Course:")).toHaveValue("TestCourse");

    await userEvent.selectOptions(screen.getByRole("combobox"), "1");
    expect(screen.getByRole("option", { name: "1" }).selected).toBe(true);

    await userEvent.click(screen.getByText("Back to Login Page"));
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
  });

  test("Login", async () => {
    window.alert.mockClear();
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );

    await userEvent.type(
      screen.getByPlaceholderText("Email"),
      "Testing@gmail.com",
    );
    expect(screen.getByPlaceholderText("Email")).toHaveValue(
      "Testing@gmail.com",
    );

    await userEvent.type(screen.getByPlaceholderText("Password"), "55555");
    expect(screen.getByPlaceholderText("Password")).toHaveValue("55555");

    await userEvent.click(screen.getByText("Login"));
    expect(window.alert).toHaveBeenCalledTimes(1);

    await userEvent.click(screen.getByText("Sign Up"));
    expect(screen.getByLabelText("*Username:")).toBeInTheDocument();
    expect(screen.getByLabelText("Telegram:")).toBeInTheDocument();
  });
});
