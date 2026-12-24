import { expect, test } from "vitest";
import { Tag } from "../src/index.js";

test("renders void tags without closing tags", () => {
  expect(new Tag("br").toString()).toBe("<br>");
  expect(new Tag("img", { src: "path/to/image" }).toString()).toBe('<img src="path/to/image">');
  expect(new Tag("input", { type: "submit", value: "Save" }).toString()).toBe(
    '<input type="submit" value="Save">',
  );
});

test("closes paired tags even without content", () => {
  expect(new Tag("div").toString()).toBe("<div></div>");
  expect(new Tag("label", {}, "Email").toString()).toBe("<label>Email</label>");
  expect(new Tag("label", { for: "email" }, "Email").toString()).toBe(
    '<label for="email">Email</label>',
  );
});

test("renders numeric attributes and escapes quoted values", () => {
  expect(new Tag("input", { size: 20, value: 'A & "B"' }).toString()).toBe(
    '<input size="20" value="A &amp; &quot;B&quot;">',
  );
});
