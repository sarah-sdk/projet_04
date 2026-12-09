import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Register from "../../../../pages/Register";

export const renderRegister = () => {
  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>,
  );
};
