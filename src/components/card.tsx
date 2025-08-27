import { Blog } from "@/utils/constants";
import Image from "next/image";
import Link from "next/link";
import { unstable_ViewTransition as ViewTransition } from 'react'

export function Card({ blog }: { blog: Blog }) {
  return (
    <div
      key={blog.id}
      className="relative max-w-sm overflow-hidden rounded-lg w-full [&>*:not(img)]:px-4 pb-4 border border-transparent bg-border-[15deg] from-transparent via-neutral-400 to-neutral-800">
      <ViewTransition name={`blog-image-${blog.id}`}>
        <Image
          priority
          src={blog.image}
          alt={blog.title}
          width={300}
          height={300}
          className="object-cover w-full mb-4"
        />
      </ViewTransition>
      <ViewTransition name={`blog-title-${blog.id}`}>
        <h2 className="text-2xl font-bold">{blog.title}</h2>
      </ViewTransition>
      <p className="text-sm mt-1">{blog.description}</p>
      <ViewTransition name={`blog-date-${blog.id}`}>
        <p className="text-sm text-neutral-500 mt-2">{blog.date}</p>
      </ViewTransition>
      <Link href={`/blog/${blog.id}`} className="inset-0 absolute" />
    </div>
  );
}
