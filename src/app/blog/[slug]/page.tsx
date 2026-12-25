import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const articles = {
  "building-useful-digital-solutions": {
    title: "Building Useful Digital Solutions", category: "Development", read: "4 min read",
    intro: "Good software begins with a real need. A clear problem gives a project direction before the first component or database table exists.",
    sections: [
      ["Start with the people and the problem", "Write down who the software is for, what they are trying to do, and what makes that task difficult today. A small, specific problem is easier to understand and solve than a broad idea like ‘make work better.’"],
      ["Keep the first version focused", "Choose the essential workflow and build that path from beginning to end. Clear inputs, useful feedback, and a reliable outcome matter more than a long feature list. A focused first version also makes it easier to learn from actual use."],
      ["Make room to improve", "Useful products change as their users and requirements become clearer. Keep the structure understandable, note assumptions, and leave space to revise decisions when new information arrives."]
    ]
  },
  "lessons-from-full-stack-development": {
    title: "Lessons from Full Stack Development", category: "Engineering", read: "5 min read",
    intro: "Working across the frontend and backend makes the connections between interface behavior, application rules, and stored data easier to see.",
    sections: [
      ["Treat the whole path as one experience", "A form is not finished when it looks right. Its validation, request handling, error response, and success state all affect whether a person can complete the task. Thinking through that full path helps find gaps early."],
      ["Keep boundaries clear", "Components, API handlers, and data access each have different jobs. Clear boundaries make changes easier to reason about and keep interface details from becoming tangled with business rules."],
      ["Build for useful feedback", "Loading, empty, success, and error states are part of the product. They explain what the system is doing and give people a next step when something does not work as expected."]
    ]
  },
  "thinking-about-databases": {
    title: "Thinking Clearly About Databases", category: "Databases", read: "3 min read",
    intro: "A thoughtful data model gives an application a dependable foundation. It starts by describing the information and relationships the product actually needs.",
    sections: [
      ["Name the important things", "Identify the main entities and the facts that belong to each one. Consistent names and clear ownership help the schema communicate its intent to the people maintaining it."],
      ["Represent relationships deliberately", "One-to-many and many-to-many relationships have different shapes. Expressing those relationships directly can prevent duplicated data and make common queries easier to understand."],
      ["Protect data quality", "Constraints and validation work together. Enforce essential invariants close to the data, then provide helpful messages at the interface so people can correct mistakes without guessing."]
    ]
  }
} as const;

export function generateStaticParams() { return Object.keys(articles).map((slug) => ({ slug })); }

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles[slug as keyof typeof articles];
  if (!article) notFound();
  return <main className="article-page page-wrap"><Link className="article-back" href="/#blog"><ArrowLeft size={15} /> Back to notes</Link><article><p className="eyebrow">{article.category} <span>·</span> {article.read}</p><h1>{article.title}</h1><p className="article-intro">{article.intro}</p>{article.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}<div className="article-author">Bedasa Negash <span>·</span> Full Stack Developer</div></article></main>;
}
