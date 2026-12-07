import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import SessionCard from "../../../components/SessionCard";
import { newbieSession } from "../../fixtures/sessions";

const renderSession = () => {
  render(
    <MemoryRouter>
      <SessionCard session={newbieSession} isAdmin={false} onDelete={vi.fn()} />
      <Routes>
        <Route path="/sessions/1" element={<h1>Session details</h1>} />
      </Routes>
    </MemoryRouter>,
  );
};

describe("Navigation", () => {
  it("should display a link to session details", async () => {
    renderSession();

    expect(await screen.findByRole("link", { name: "View Details" }));
  });

  it("should navigate to the session details page", async () => {
    renderSession();

    const detailLink = screen.getByRole("link", { name: "View Details" });

    fireEvent.click(detailLink);

    expect(
      await screen.findByRole("heading", { name: "Session details" }),
    ).toBeInTheDocument();
  });
});
