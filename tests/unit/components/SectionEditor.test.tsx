import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SectionEditor } from "@/lib/components/ChapterGuide/SectionEditor";

function setup(props: Partial<React.ComponentProps<typeof SectionEditor>> = {}) {
  const onSave = jest.fn().mockResolvedValue(null);
  const onCancel = jest.fn();
  render(<SectionEditor onSave={onSave} onCancel={onCancel} {...props} />);
  return { onSave, onCancel };
}

const setText = (value: string) =>
  fireEvent.change(screen.getByLabelText("Text"), { target: { value } });
const setTitle = (value: string) =>
  fireEvent.change(screen.getByLabelText("Title"), { target: { value } });

describe("SectionEditor", () => {
  it("T9: whitespace-only text shows an alert and does not call save", async () => {
    const { onSave } = setup();
    setText("   \n ");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/text is required/i);
    expect(onSave).not.toHaveBeenCalled();
  });

  it("T10: a 201-character title is blocked, 200 accepted", async () => {
    const { onSave } = setup();
    setText("hello");
    setTitle("t".repeat(201));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/title.*200/i);
    expect(onSave).not.toHaveBeenCalled();

    setTitle("t".repeat(200));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
  });

  it("T11: 5001-character text is blocked; 5000 accepted", async () => {
    const { onSave } = setup();
    setText("x".repeat(5001));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/text.*5000/i);
    expect(onSave).not.toHaveBeenCalled();

    setText("x".repeat(5000));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
  });

  it("T12: Cancel calls onCancel and never onSave", async () => {
    const { onSave, onCancel } = setup({ initial: { kind: "dm-notes", title: "", text: "orig" } });
    setText("changed");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onSave).not.toHaveBeenCalled();
  });

  it("T13: Save passes kind/title/text through onSave, omitting an empty title", async () => {
    const { onSave } = setup();
    await userEvent.selectOptions(screen.getByLabelText("Kind"), "read-aloud");
    setTitle("Intro");
    setText("  Spaced\n  text ");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() =>
      expect(onSave).toHaveBeenCalledWith({ kind: "read-aloud", title: "Intro", text: "  Spaced\n  text " }),
    );

    setTitle("  ");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() =>
      expect(onSave).toHaveBeenLastCalledWith({ kind: "read-aloud", title: undefined, text: "  Spaced\n  text " }),
    );
  });

  it("prefills from initial, hides the kind select when locked, uses monospace when requested", () => {
    setup({ initial: { kind: "handout", title: "H", text: "body" }, lockKind: true, monospace: true });
    expect(screen.queryByLabelText("Kind")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Title")).toHaveValue("H");
    expect(screen.getByLabelText("Text")).toHaveValue("body");
    expect(screen.getByLabelText("Text")).toHaveClass("font-mono");
  });

  it("T27: shows the error returned by onSave and stays open", async () => {
    const onSave = jest.fn().mockResolvedValue("text must be a non-empty string");
    setup({ onSave });
    setText("ok");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("text must be a non-empty string");
    expect(screen.getByLabelText("Text")).toHaveValue("ok");
  });

  it("T28: disables controls while disabled prop is set", () => {
    setup({ disabled: true });
    expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
  });

  it("T3: renders live title and text counters linked via aria-describedby without maxLength truncation", () => {
    setup();
    const titleInput = screen.getByLabelText("Title");
    const textInput = screen.getByLabelText("Text");

    expect(titleInput).not.toHaveAttribute("maxLength");
    expect(textInput).not.toHaveAttribute("maxLength");
    expect(screen.getByText("0 / 200")).toBeInTheDocument();
    expect(screen.getByText("0 / 5000")).toBeInTheDocument();

    const titleCounterId = screen.getByText("0 / 200").getAttribute("id");
    const textCounterId = screen.getByText("0 / 5000").getAttribute("id");
    expect(titleInput.getAttribute("aria-describedby")).toContain(titleCounterId);
    expect(textInput.getAttribute("aria-describedby")).toContain(textCounterId);

    setTitle("Hello");
    setText("World!");
    expect(screen.getByText("5 / 200")).toBeInTheDocument();
    expect(screen.getByText("6 / 5000")).toBeInTheDocument();
  });

  it("T4: over-limit title or text immediately shows red counter, inline alert, and aria-invalid", () => {
    setup();
    const titleInput = screen.getByLabelText("Title");
    const textInput = screen.getByLabelText("Text");

    setTitle("t".repeat(201));
    expect(screen.getByText("201 / 200").className).toMatch(/text-red-/);
    expect(titleInput).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Title must be at most 200 characters.");

    setTitle("ok");
    expect(titleInput).not.toHaveAttribute("aria-invalid", "true");

    setText("x".repeat(5001));
    expect(screen.getByText("5001 / 5000").className).toMatch(/text-red-/);
    expect(textInput).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Text must be at most 5000 characters.");
  });

  it("T5: clicking Save with whitespace-only text sets aria-invalid, focuses text, and does not call onSave", async () => {
    const { onSave } = setup();
    setText("   ");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    const textInput = screen.getByLabelText("Text");
    expect(screen.getByRole("alert")).toHaveTextContent("Text is required.");
    expect(textInput).toHaveAttribute("aria-invalid", "true");
    expect(textInput).toHaveFocus();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("T6: clicking Save when both title and text are invalid focuses the title input", async () => {
    const { onSave } = setup();
    setTitle("t".repeat(201));
    setText("   ");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.getByLabelText("Title")).toHaveFocus();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("T7: reports onDirtyChange(false) initially, true when modified, and false when reverted or unmounted", async () => {
    const onDirtyChange = jest.fn();
    const { unmount } = render(
      <SectionEditor
        initial={{ kind: "dm-notes", title: "Orig", text: "Body" }}
        onSave={jest.fn().mockResolvedValue(null)}
        onCancel={jest.fn()}
        onDirtyChange={onDirtyChange}
      />,
    );

    expect(onDirtyChange).toHaveBeenLastCalledWith(false);

    setText("Body changed");
    expect(onDirtyChange).toHaveBeenLastCalledWith(true);

    setText("Body");
    expect(onDirtyChange).toHaveBeenLastCalledWith(false);

    await userEvent.selectOptions(screen.getByLabelText("Kind"), "handout");
    expect(onDirtyChange).toHaveBeenLastCalledWith(true);

    unmount();
    expect(onDirtyChange).toHaveBeenLastCalledWith(false);
  });

  it("T8: passes isDirty to onCancel(isDirty) (false when clean, true when modified)", async () => {
    const { onCancel } = setup({ initial: { kind: "dm-notes", title: "T", text: "orig" } });
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenLastCalledWith(false);

    setText("modified");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenLastCalledWith(true);
  });
});
