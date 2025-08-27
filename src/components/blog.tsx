import { Blog as BlogType } from "@/utils/constants";
import Image from "next/image";
import { unstable_ViewTransition as ViewTransition } from 'react'

export function Blog({ blog }: { blog: BlogType }) {
  const { id } = blog;

  return (
    <ViewTransition>
      <section className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 grid-rows-[min-content_min-content_1fr]">
        <ViewTransition name={`blog-title-${id}`}>
          <h2 className="text-5xl xl:text-7xl font-bold mb-4 inline-block">{blog.title}</h2>
        </ViewTransition>
        <ViewTransition name={`blog-date-${id}`}>
          <p className="text-3xl text-neutral-500 col-start-1">{blog.date}</p>
        </ViewTransition>
        <p className="text-lg col-start-1">{blog.description}</p>
        <ViewTransition name={`blog-image-${id}`}>
          <Image
            priority
            src={blog.image}
            alt={blog.title}
            width={300}
            height={300}
            className="object-cover max-w-xs mb-4 row-start-1 row-end-4 col-start-2 hidden lg:block"
          />
        </ViewTransition>
      </section>
      <p className="text-pretty max-w-3xl mt-12 lg:mt-0">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh. Mauris ac mauris sed
      </p>
    </ViewTransition>
  );
}
