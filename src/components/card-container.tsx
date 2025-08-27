import { BLOGS } from "@/utils/constants";
import { Card } from "@/components/card";

export function CardContainer() {
  return (
    <section className="flex flex-wrap gap-6 justify-center">
      {BLOGS.map((blog) => (
        <Card key={blog.id} blog={blog} />
      ))}
    </section>
  );
}
