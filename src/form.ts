import Tag from "./tag.js";

type Attributes = Record<string, string | number>;
type InputOptions = {
  as?: "textarea" | "input";
  label?: string;
  labelHtml?: Attributes;
  [key: string]: string | number | Attributes | undefined;
};

function escapeText(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export default class Form {
  private readonly fields: Tag[] = [];

  constructor(private readonly template: object) {}

  input(name: string, { as = "input", label, labelHtml, ...rest }: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const attributes: Attributes = {};
    for (const [key, attr] of Object.entries(rest)) {
      if (typeof attr === "string" || typeof attr === "number") {
        attributes[key] = attr;
      }
    }
    const caption = label ?? name.charAt(0).toUpperCase() + name.slice(1);
    this.fields.push(new Tag("label", { for: name, ...labelHtml }, escapeText(caption)));

    const value = String((this.template as Record<string, unknown>)[name] ?? "");
    if (as === "textarea") {
      const text = escapeText(value);
      this.fields.push(new Tag("textarea", { cols: 20, rows: 40, name, ...attributes }, text));
    } else {
      this.fields.push(new Tag("input", { name, type: "text", value, ...attributes }));
    }
  }

  submit(value = "Save"): void {
    this.fields.push(new Tag("input", { type: "submit", value }));
  }

  toString(): string {
    return this.fields.join("");
  }
}
