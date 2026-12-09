import { Session } from "../../types";
import { triss, yennefer } from "./teachers";
import { gandalf, geralt } from "./users";

export const newbieSession: Session = {
  id: 1,
  name: "Yoga débutant",
  date: "07/12/2026",
  description: "Introduction aux postures fondamentales du yoga",
  teacher: triss,
  users: [geralt.id],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const advandedSession: Session = {
  id: 2,
  name: "Yoga avancé",
  date: new Date().toISOString(),
  description: "Séance intensive axée sur l'équilibre et la souplesse",
  teacher: yennefer,
  users: [gandalf.id, geralt.id],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
