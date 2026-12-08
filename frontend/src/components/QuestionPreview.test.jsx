import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import QuestionPreview from "./QuestionPreview";

afterEach(cleanup);

// Search results carry AnswerCount instead of the Answers array.
const searchResult = {
  id: "questions/stackoverflow/1",
  Title: "How do I index a vector field?",
  Body: "Short body",
  Community: "stackoverflow",
  Tags: ["ravendb"],
  Owner: "users/stackoverflow/7",
  FavoriteCount: 0,
  ViewCount: 12,
  CreationDate: "2020-01-01T00:00:00.000Z",
};

function renderPreview(question) {
  render(
    <MemoryRouter>
      <QuestionPreview question={question} users={{}} />
    </MemoryRouter>
  );
  return screen.getByText("answers").previousSibling.textContent;
}

describe("QuestionPreview", () => {
  it("shows the answer count of a search result", () => {
    expect(renderPreview({ ...searchResult, AnswerCount: 3 })).toBe("3");
  });

  it("shows zero when the count is missing", () => {
    expect(renderPreview(searchResult)).toBe("0");
  });
});
