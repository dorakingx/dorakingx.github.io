import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../lib/language.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 }
});
const { pathInLanguage } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

test("switching languages on a business or privacy page keeps the page", () => {
  for (const page of ["business", "privacy"]) {
    assert.equal(pathInLanguage(`/en/${page}/`, "ja"), `/ja/${page}/`);
    assert.equal(pathInLanguage(`/ja/${page}/`, "en"), `/en/${page}/`);
    assert.equal(pathInLanguage(`/ja/${page}/`, "ja"), `/ja/${page}/`);
  }
});
