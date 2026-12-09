import { render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Login from "../../../../pages/Login";

export const renderLogin = () => {
  render(
    <MemoryRouter initialEntries={["/login"]}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<h1>Register</h1>} />
        <Route path="/sessions" element={<h1>Sessions</h1>} />
      </Routes>
    </MemoryRouter>,
  );
};
