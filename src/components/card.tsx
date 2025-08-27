import { Blog } from "@/utils/constants";
import Image from "next/image";
import Link from "next/link";
import { unstable_ViewTransition as ViewTransition } from 'react'

export function Card({ blog }: { blog: Blog }) {
  return (
    <article
      key={blog.id}
      className="relative max-w-sm overflow-hidden rounded-lg w-full [&>*:not(img)]:px-4 pb-4 border border-transparent bg-border-[15deg] from-transparent via-neutral-400 to-neutral-800"
      aria-labelledby={`blog-title-${blog.id}`}
      aria-describedby={`blog-description-${blog.id}`}
    >
      <ViewTransition name={`blog-image-${blog.id}`}>
        <Image
          priority
          src={blog.image}
          alt={`Featured image for ${blog.title}`}
          width={300}
          height={300}
          className="object-cover w-full mb-4"
          aria-hidden="true"
        />
      </ViewTransition>
      
      <div className="space-y-2">
        <ViewTransition name={`blog-title-${blog.id}`}>
          <h3 id={`blog-title-${blog.id}`} className="text-2xl font-bold">{blog.title}</h3>
        </ViewTransition>
        
        <p id={`blog-description-${blog.id}`} className="text-sm mt-1 text-neutral-700 text-pretty">{blog.description}</p>
        
        <ViewTransition name={`blog-date-${blog.id}`}>
          <time 
            dateTime={blog.date}
            className="text-sm text-neutral-500 mt-2 block"
            aria-label={`Published on ${new Date(blog.date).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}`}
          >
            {blog.date}
          </time>
        </ViewTransition>
      </div>
      
      <Link 
        href={`/blog/${blog.id}`} 
        className="inset-0 absolute focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg"
        aria-label={`Read full article: ${blog.title}`}
        aria-describedby={`blog-description-${blog.id}`}
      />
    </article>
  );
}
