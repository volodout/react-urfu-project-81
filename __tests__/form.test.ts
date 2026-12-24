import { expect, test } from "vitest";
import HexletCode from "../src/index.js";

const template = { name: "rob", job: "hexlet", gender: "m" };

test("renders an empty POST form with the default action", () => {
  const form = HexletCode.formFor(template, {}, () => {});
  expect(form).toBe('<form action="#" method="post"></form>');
});

test("uses the supplied URL as the form action", () => {
  const form = HexletCode.formFor(template, { url: "/users" }, () => {});
  expect(form).toBe('<form action="/users" method="post"></form>');
});

test("renders text and textarea fields in call order", () => {
  const form = HexletCode.formFor(template, { method: "post" }, (f) => {
    f.input("name");
    f.input("job", { as: "textarea" });
  });
  expect(form).toBe(
    '<form action="#" method="post"><label for="name">Name</label><input name="name" type="text" value="rob"><label for="job">Job</label><textarea cols="20" rows="40" name="job">hexlet</textarea></form>',
  );
});

test("applies extra attributes only to the requested input", () => {
  const form = HexletCode.formFor(template, {}, (f) => {
    f.input("name", { class: "user-input" });
    f.input("job");
  });
  expect(form).toBe(
    '<form action="#" method="post"><label for="name">Name</label><input name="name" type="text" value="rob" class="user-input"><label for="job">Job</label><input name="job" type="text" value="hexlet"></form>',
  );
});

test("overrides textarea dimensions", () => {
  const form = HexletCode.formFor(template, { url: "#" }, (f) =>
    f.input("job", { as: "textarea", rows: 50, cols: 50 }),
  );
  expect(form).toBe(
    '<form action="#" method="post"><label for="job">Job</label><textarea cols="50" rows="50" name="job">hexlet</textarea></form>',
  );
});

test("rejects a missing field", () => {
  expect(() => HexletCode.formFor(template, { url: "/users" }, (f) => f.input("age"))).toThrow(
    new Error("Field 'age' does not exist in the template."),
  );
});

test("escapes textarea text", () => {
  const form = HexletCode.formFor({ job: "</textarea>&" }, {}, (f) =>
    f.input("job", { as: "textarea" }),
  );
  expect(form).toContain(">&lt;/textarea&gt;&amp;</textarea>");
});

test.each([
  [undefined, "Save"],
  ["Wow", "Wow"],
])("renders submit with caption %s", (caption, expected) => {
  const form = HexletCode.formFor(template, {}, (f) => {
    f.input("name");
    f.input("job", { as: "textarea" });
    f.submit(caption);
  });
  expect(form).toBe(
    [
      '<form action="#" method="post">',
      '<label for="name">Name</label><input name="name" type="text" value="rob">',
      '<label for="job">Job</label><textarea cols="20" rows="40" name="job">hexlet</textarea>',
      `<input type="submit" value="${expected}"></form>`,
    ].join(""),
  );
});

test("keeps label options separate from field attributes", () => {
  const form = HexletCode.formFor(template, {}, (f) => {
    f.input("job", { label: "Profession", labelHtml: { class: "label-lg" } });
    f.submit();
  });
  expect(form).toBe(
    '<form action="#" method="post"><label for="job" class="label-lg">Profession</label><input name="job" type="text" value="hexlet"><input type="submit" value="Save"></form>',
  );
});
