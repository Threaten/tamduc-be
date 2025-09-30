import type { CollectionSlug, FieldHook } from "payload";
import payload from "payload";

let randomSlug = "";
randomSlug = crypto.getRandomValues(new Uint8Array(3)).join("");

export const formatSlug = (val: string): string => {
  return val
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "")
    .toLowerCase();
};

export const formatSlugWithRandom = (val: string): string => {
  return (
    val
      .replace(/ /g, "-")
      .replace(/[^\w-]+/g, "")
      .toLowerCase() +
    "-" +
    randomSlug
  );
};

export const formatSlugHook =
  (fallback: string): FieldHook =>
  ({ data, operation, originalDoc, value, collection }) => {
    if (typeof value === "string") {
      return formatSlug(value);
    }

    if (operation === "create" || !data?.slug) {
      const fallbackData = data?.[fallback] || data?.[fallback];

      if (fallbackData && typeof fallbackData === "string") {
        return formatSlugWithRandom(fallbackData);
      }
    }

    return value;
  };

export default formatSlug;
