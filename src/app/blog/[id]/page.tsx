import { BLOGS } from '@/utils/constants';
import { Blog } from '@/components/blog';
import { notFound } from 'next/navigation';

export default async function Page(
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  const blog = BLOGS.find((blog) => blog.id === id);

  if (!blog) {
    notFound();
  }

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

export async function generateMetadata(
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  const blog = BLOGS.find((blog) => blog.id === id);

  if (!blog) {
    return {
      title: 'Blog Post Not Found',
    };
  }

  return {
    title: blog.title,
    description: blog.description,
    openGraph: {
      title: blog.title,
      description: blog.description,
      type: 'article',
      publishedTime: blog.date,
      images: [
        {
          url: blog.image,
          width: 1200,
          height: 630,
          alt: `Featured image for ${blog.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.description,
      images: [blog.image],
    },
  };
}
