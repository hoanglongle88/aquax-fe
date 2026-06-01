import { Typography } from "antd";

export const AppBrand = () => {
  return (
    <div className="flex items-center gap-3 lg:h-26 lg:px-8">
      <div className="relative h-12 w-9 shrink-0">
        <div className="absolute left-1/2 top-0 h-10 w-7 -translate-x-1/2 rotate-180 rounded-[70%_30%_70%_30%] bg-linear-to-br from-[#77b75b] via-[#4b9851] to-[#1f6b49]" />
        <div className="absolute left-1/2 top-2 h-8 w-4 -translate-x-1/2 rotate-180 rounded-[70%_30%_70%_30%] bg-[#edf7ee]" />
        <div className="absolute bottom-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#70ad58]" />
        <div className="absolute bottom-0 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-[#2f6f3f]" />
      </div>

      <div className="min-w-0">
        <Typography.Title
          level={4}
          className="mb-0! leading-tight! text-slate-950!"
        >
          AquaX
        </Typography.Title>
        <Typography.Text className="text-sm text-slate-600">
          Admin Dashboard
        </Typography.Text>
      </div>
    </div>
  );
};
