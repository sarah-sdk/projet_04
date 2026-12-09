import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../../../../pages/Login";

export const renderLogin = () => {
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>,
  );
};
