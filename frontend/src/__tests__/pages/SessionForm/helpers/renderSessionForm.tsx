import { render } from "@testing-library/react";
import { useRequireAuth } from "../../../../hooks/useRequireAuth";
import {
  mockGet,
  mockGetToken,
  mockUseRequireAuth,
} from "../../../fixtures/mocks";
import { gandalf } from "../../../fixtures/users";
import SessionForm from "../../../../pages/SessionForm";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { newbieSession } from "../../../fixtures/sessions";
import { User } from "../../../../types";
import { triss, yennefer } from "../../../fixtures/teachers";

export const renderSessionForm = (
  mode: "edit" | "create",
  profile: User = gandalf,
) => {
  mockGetToken.mockReturnValue("fake-token");
  mockUseRequireAuth.mockReturnValue({
    user: profile,
    isAuthenticated: true,
  } as ReturnType<typeof useRequireAuth>);

  if (mode === "edit") {
    mockGet.mockResolvedValue({ data: newbieSession });
  }

  mockGet.mockResolvedValue({ data: [yennefer, triss] });

  render(
    <MemoryRouter
      initialEntries={[
        mode === "create" ? "/sessions/create" : "/sessions/edit/1",
      ]}
    >
      <Routes>
        <Route path="/sessions/create" element={<SessionForm />} />
        <Route path="/sessions/edit/:id" element={<SessionForm />} />
        <Route path="/sessions" element={<h1>Sessions</h1>} />
      </Routes>
    </MemoryRouter>,
  );
};
