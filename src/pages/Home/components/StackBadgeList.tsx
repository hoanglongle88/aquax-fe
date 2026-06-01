import { Tag } from "antd";

const STACK_ITEMS = [
  "Vite",
  "React",
  "TypeScript",
  "Ant Design",
  "TailwindCSS",
  "React Query",
  "Axios",
];

export const StackBadgeList = () => {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {STACK_ITEMS.map((item) => (
        <Tag key={item} color="processing" className="px-3 py-1 text-sm">
          {item}
        </Tag>
      ))}
    </div>
  );
};
