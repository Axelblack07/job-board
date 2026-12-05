


import { describe, it, expect } from "vitest";
import { jobScheme } from "./App";

describe("jobScheme", () => {

  const valid = {title: "Frontend Developer (React)", company: "TechNova", salary: 2500, level: "junior", remote: true};

  it("принемает верные данные", () => {
    const result = jobScheme.safeParse(valid);
    expect(result.success).toBe(true);
  })

  it("отклоняте короткое название короче 3 символов", () => {
    const result = jobScheme.safeParse({...valid, title: "as"});
    expect(result.success).toBe(false);
  });

  it("отклоняет команию из одного символа", () => {
    const result = jobScheme.safeParse({...valid, company: "A"});
    expect(result.success).toBe(false);
  });

  it("отклоняет сумму оклада 0", () => {
    const result = jobScheme.safeParse({...valid, salary: 0});
    expect(result.success).toBe(false);
  });

  it("отклоняет оклады написанные текстом", () => {
    const result = jobScheme.safeParse({ ...valid, salary: "abc" });
    expect(result.success).toBe(false);
  });

  it("отклоняет уровень не из списка", () => {
    const result = jobScheme.safeParse({ ...valid, level: "expert" });
    expect(result.success).toBe(false);
  });
})