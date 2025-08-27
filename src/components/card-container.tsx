import { BLOGS } from "@/utils/constants";
import { Card } from "@/components/card";

export function CardContainer() {
  return (
    <section aria-labelledby="blog-heading" className="space-y-6">
      <ul className="flex flex-wrap gap-6 justify-center" role="list">
        {BLOGS.map((blog) => (
          <li key={blog.id} role="listitem" className="text-left">
            <Card blog={blog} />
          </li>
        ))}
      </ul>
    </section>
  );
}
