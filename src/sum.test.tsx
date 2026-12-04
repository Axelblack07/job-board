import { describe, it, expect, afterEach,vi } from "vitest";
import {render, screen, fireEvent, cleanup } from "@testing-library/react";
import {SaveButton} from "./App";

afterEach(cleanup);

describe("SaveButton", () => {
  it("показывает 'Сохранить', если не сохранено", () => {
    render(<SaveButton saved={false} onClick={() => {}} />);
    expect(screen.getByText("Сохранить")).toBeTruthy();
  });

  it("показывает 'Сохранено', если сохранено", () => {
    render(<SaveButton saved={true} onClick={() => {}} />);
    expect(screen.getByText("Сохранено")).toBeTruthy();
  });

  it("вызывает onClick при клике", () => {
    const onClick = vi.fn();
    render(<SaveButton saved={false} onClick={onClick}/>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
  
})