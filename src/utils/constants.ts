export const BLOGS = [
  {
    id: "5",
    title: "A Quick Guide to Focus",
    description: "Simple tips for staying sharp every day.",
    image: "https://picsum.photos/id/238/1000",
    date: "2023-01-05",
  },
  {
    id: "4",
    title: "Mind Changing Books",
    description: "Three reads that shifted my thinking.",
    image: "https://picsum.photos/id/239/1000",
    date: "2023-01-04",
  },
  {
    id: "3",
    title: "Lessons from My First Job",
    description: "Key lessons my first job taught me.",
    image: "https://picsum.photos/id/240/1000",
    date: "2023-01-03",
  },
];

export type Blog = typeof BLOGS[number];
