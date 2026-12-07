import { describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import SessionCard from "../../../components/SessionCard";
import { newbieSession } from "../../fixtures/sessions";
import { render, screen } from "@testing-library/react";

const renderSession = () => {
  render(
    <MemoryRouter>
      <SessionCard session={newbieSession} isAdmin={false} onDelete={vi.fn()} />
    </MemoryRouter>,
  );
};

describe("Display", () => {
  it("should render the session name", async () => {
    renderSession();

    expect(await screen.findByText(newbieSession.name)).toBeInTheDocument();
  });

  it("should render the session date", async () => {
    renderSession();

    expect(
      await screen.findByText(
        `Date: ${new Date(newbieSession.date).toLocaleDateString()}`,
      ),
    ).toBeInTheDocument();
  });

  it("should render the teacher's full name", async () => {
    renderSession();

    expect(
      await screen.findByText(
        `Teacher: ${newbieSession.teacher.firstName} ${newbieSession.teacher.lastName}`,
      ),
    ).toBeInTheDocument();
  });

  it("should render the number of participants", async () => {
    renderSession();

    expect(
      await screen.findByText(`Participants: ${newbieSession.users.length}`),
    ).toBeInTheDocument();
  });

  it("should render the session description", async () => {
    renderSession();

    expect(
      await screen.findByText(newbieSession.description),
    ).toBeInTheDocument();
  });
});
