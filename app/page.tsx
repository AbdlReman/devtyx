import type { Metadata } from "next";
import HomeContent from "@/components/home/HomeContent";
import { buildMetadata } from "@/lib/seo";
import { getAllProjects } from "@/lib/models/project";
import { getBlogPostsListing } from "@/lib/models/blog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "DEVTYX | Web Design, eCommerce & Custom Web App Development",
  description:
    "DEVTYX builds fast, conversion-focused websites, online stores, and custom web apps for businesses worldwide. 70+ products delivered. Get a free quote.",
  path: "/",
});

export default async function Home() {
  // The rest of the homepage doesn't depend on the database — if it's
  // briefly unreachable, degrade to hiding the projects carousel instead of
  // taking the whole homepage down with it.
  const projects = await getAllProjects().catch(() => []);
  const posts = await getBlogPostsListing().catch(() => []);
  return <HomeContent projects={projects} posts={posts.slice(0, 3)} />;
}
