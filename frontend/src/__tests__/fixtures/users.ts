import { User } from "../../types";

export const geralt: User = {
  id: 1,
  email: "geralt@kaer-morhen.dev",
  firstName: "Geralt",
  lastName: "de Riv",
  admin: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const gandalf: User = {
  id: 2,
  email: "gandalf@middle-earth.dev",
  firstName: "Gandalf",
  lastName: "le Gris",
  admin: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
