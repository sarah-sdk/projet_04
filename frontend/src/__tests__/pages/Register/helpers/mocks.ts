import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

export const fillRegisterForm = async (
  user: ReturnType<typeof userEvent.setup>,
  options?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
  },
) => {
  const values = {
    firstName: "Yennefer",
    lastName: "de Vengerberg",
    email: "yennefer@witcher.dev",
    password: "myPassword123!",
    ...options,
  };

  if (values.firstName) {
    await user.type(screen.getByLabelText("First Name"), values.firstName);
  }

  if (values.lastName) {
    await user.type(screen.getByLabelText("Last Name"), values.lastName);
  }
  if (values.email) {
    await user.type(screen.getByLabelText("Email"), values.email);
  }

  if (values.password) {
    await user.type(screen.getByLabelText("Password"), values.password);
  }
};

export const formData = {
  firstName: "Yennefer",
  lastName: "de Vengerberg",
  email: "yennefer@witcher.dev",
  password: "myPassword123!",
};
