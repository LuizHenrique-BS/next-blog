import { postRepository } from "@/repositories/post";

export async function findAllPublicPostsCached() {
  "use cache";
  return await postRepository.findAllPublic();
}

export async function findPostBySlugCached(slug: string) {
  "use cache";
  return await postRepository.findBySlug(slug);
}

export async function findPostByIdCached(id: string) {
  "use cache";
  return await postRepository.findById(id);
}
