import { geralt } from "./users";
import { newbieSession } from "./sessions";

export const regularUser = {
  ...geralt,
  admin: false,
};

export const adminUser = {
  ...geralt,
  admin: true,
};

export const sessionWithoutParticipants = {
  ...newbieSession,
  users: [],
};

export const sessionWithParticipant = {
  ...newbieSession,
  users: [regularUser.id],
};
