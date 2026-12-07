import { Session } from "../../types";
import { gandalf, geralt } from "./users";

export const newbieSession: Session = {
  id: 1,
  name: "Yoga débutant",
  date: "07/12/2026",
  description: "Introduction aux postures fondamentales du yoga",
  teacher: {
    id: gandalf.id,
    firstName: gandalf.firstName,
    lastName: gandalf.lastName,
    createdAt: gandalf.createdAt,
    updatedAt: gandalf.updatedAt,
  },
  users: [geralt.id],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const advandedSession: Session = {
  id: 1,
  name: "Yoga avancé",
  date: new Date().toISOString(),
  description: "Séance intensive axée sur l'équilibre et la souplesse",
  teacher: {
    id: geralt.id,
    firstName: geralt.firstName,
    lastName: geralt.lastName,
    createdAt: geralt.createdAt,
    updatedAt: geralt.updatedAt,
  },
  users: [gandalf.id, geralt.id],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
