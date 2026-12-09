import { render } from "@testing-library/react";
import { useRequireAuth } from "../../../../hooks/useRequireAuth";
import {
  mockGet,
  mockGetToken,
  mockUseRequiredAuth,
} from "../../../fixtures/mocks";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import SessionDetail from "../../../../pages/SessionDetail";
import { Session, User } from "../../../../types";
import { regularUser } from "../../../fixtures/sessionDetail";

export const renderSessionDetail = (
  session: Session | null,
  user: User = regularUser,
) => {
  mockGetToken.mockReturnValue("fake-token");
  mockUseRequiredAuth.mockReturnValue({
    user,
    isAuthenticated: true,
  } as ReturnType<typeof useRequireAuth>);
  mockGet.mockResolvedValue({ data: session });

  render(
    <MemoryRouter initialEntries={["/sessions/1"]}>
      <Routes>
        <Route path="/sessions/:id" element={<SessionDetail />} />
        <Route path="/sessions/edit/:d" element={<h1>Edit page</h1>} />
        <Route path="/sessions" element={<h1>Sessions</h1>} />
      </Routes>
    </MemoryRouter>,
  );
};
