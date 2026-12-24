import Form from "./form.js";
import Tag from "./tag.js";

export { Tag };

export default class HexletCode {
  static formFor(
    template: object,
    { url = "#", method = "post" }: { url?: string; method?: string },
    build: (form: Form) => void,
  ): string {
    const form = new Form(template);
    build(form);
    return new Tag("form", { action: url, method }, form.toString()).toString();
  }
}
