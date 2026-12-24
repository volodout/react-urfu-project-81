import Tag from "./tag.js";

type InputOptions = Record<string, string | number> & { as?: "textarea" | "input" };

export default class Form {
  private readonly fields: Tag[] = [];

  constructor(private readonly template: object) {}

  input(name: string, { as = "input", ...attributes }: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = String((this.template as Record<string, unknown>)[name] ?? "");
    if (as === "textarea") {
      const text = value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      this.fields.push(new Tag("textarea", { cols: 20, rows: 40, name, ...attributes }, text));
    } else {
      this.fields.push(new Tag("input", { name, type: "text", value, ...attributes }));
    }
  }

  toString(): string {
    return this.fields.join("");
  }
}
