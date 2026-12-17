import type { Options } from "rehype-sanitize";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import type { PluggableList } from "unified";
import rehypeRaw from "rehype-raw";

// Iframe hanya untuk embed video dari editor artikel (Quill).
const ALLOWED_IFRAME =
  /^https:\/\/(www\.youtube(-nocookie)?\.com\/embed\/|player\.vimeo\.com\/video\/)/;

// Hanya warna dan perataan teks yang boleh lewat atribut style.
const SAFE_STYLE =
  /^(\s*(color|background-color|text-align)\s*:\s*(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|[a-z-]+)\s*(;|$))+\s*$/i;

const schema: Options = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "iframe", "u"],
  attributes: {
    ...defaultSchema.attributes,
    "*": [
      ...(defaultSchema.attributes?.["*"] ?? []),
      ["className", /^ql-/],
      ["style", SAFE_STYLE],
    ],
    iframe: [["src", ALLOWED_IFRAME], "allowFullScreen", "frameBorder"],
  },
};

export const articleRehypePlugins: PluggableList = [
  rehypeRaw,
  [rehypeSanitize, schema],
];
