
import { describe, it, expect, beforeEach } from "vitest";
import { useSavedStore } from "./App";

beforeEach(() => {
  useSavedStore.setState({savedIds: []});
});

describe("savedIds", () => {
  it("Добавляет id в список", () => {
    useSavedStore.getState().onToggleSave(5);
    expect(useSavedStore.getState().savedIds).toEqual([5]);
  });

  it("убирает id при повторном вызове", () => {
    useSavedStore.getState().onToggleSave(5);
    useSavedStore.getState().onToggleSave(5);
    expect(useSavedStore.getState().savedIds).toEqual([]);
  });

  it("добавлено несколько id в список", () => {
    useSavedStore.getState().onToggleSave(1);
    useSavedStore.getState().onToggleSave(5);
    expect(useSavedStore.getState().savedIds).toEqual([1, 5]);
  })
});