import { gandalf, geralt } from "./users";
import { newbieSession } from "./sessions";

export const regularUser = {
  ...geralt,
};

export const adminUser = {
  ...gandalf,
};

export const sessionWithoutParticipants = {
  ...newbieSession,
  users: [],
};

export const sessionWithParticipant = {
  ...newbieSession,
  users: [regularUser.id],
};
