import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const dir = path.join(process.cwd(), "content");
export const articles = fs
  .readdirSync(dir)
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => {
    const { data, content } = matter(
      fs.readFileSync(path.join(dir, file), "utf8"),
    );
    return {
      slug: file.replace(/\.mdx$/, ""),
      title: String(data.title),
      image: String(data.image),
      date: String(data.date),
      content,
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export function dateLabel(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
