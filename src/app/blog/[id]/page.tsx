import { BLOGS } from '@/utils/constants';
import { Blog } from '@/components/blog';

export default async function Page(
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  const blog = BLOGS.find((blog) => blog.id === id)!;

  return (
    <Blog blog={blog} />
  );
}

export async function generateStaticParams() {
  return BLOGS.map((blog) => ({
    params: { id: blog.id },
  }))
}

export const dynamic = 'force-static'
