import Tag from "./tag.js";

export { Tag };

export default class HexletCode {
  static formFor<T extends object>(
    _template: T,
    { url = "#" }: { url?: string },
    build: (form: object) => void,
  ): string {
    build({});
    return new Tag("form", { action: url, method: "post" }).toString();
  }
}
