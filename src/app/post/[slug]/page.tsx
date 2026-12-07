import { Suspense } from "react";
import { notFound } from "next/navigation";
import { findPostBySlugCached } from "@/lib/post/queries";
import { SpinLoader } from "@/components/SpinLoader";

type PostSlugPageProps = {
  params: Promise<{ slug: string }>;
};

async function PostContent({ params }: PostSlugPageProps) {
  const { slug } = await params;
  let post;

  try {
    post = await findPostBySlugCached(slug);
  } catch {
    post = undefined;
  }

  if (!post) notFound();

  return (
    <div>
      <p>{post.title}</p>
    </div>
  );
}

export default function PostSlugPage({ params }: PostSlugPageProps) {
  return (
    <Suspense fallback={<SpinLoader />}>
      <PostContent params={params} />
    </Suspense>
  );
}
