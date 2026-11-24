import React from "react";

type StatCardProps = {
  value: React.ReactNode;
  title: string;
  badge?: React.ReactNode;
  bottom: React.ReactNode;
};

const StatCard = ({ value, title, badge, bottom }: StatCardProps) => {
  return (
    <div className="p-6 border border-grey-50 flex flex-col bg-white rounded-xl gap-6 w-full min-h-35">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold text-[11px] leading-3.25 tracking-[0.06px] uppercase text-grey-400">
            {title}
          </p>

          {badge}
        </div>

        <h3 className="font-semibold">{value}</h3>
      </div>

      <div className="flex items-center gap-1.5">{bottom}</div>
    </div>
  );
};

export default StatCard;
