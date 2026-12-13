import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import { articles, dateLabel } from "../../articles";

export const dynamicParams = false;
export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

async function post({ params }: Props) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return { title: (await post(props)).title + " — Harshit Singh" };
}
export default async function Article(props: Props) {
  const { title, date, content } = await post(props);
  return (
    <main className="max-w-3xl px-6 py-14 mx-auto">
      <Link className="hover:underline" href="/#writing">
        ← All writing
      </Link>
      <article className="my-16">
        <time dateTime={date}>{dateLabel(date)}</time>
        <h1 className="my-7 text-5xl leading-tight tracking-tight">{title}</h1>
        <Markdown remarkPlugins={[gfm]}>{content}</Markdown>
      </article>
      <Link href="/#writing">← All writing</Link>
    </main>
  );
}
