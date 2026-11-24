import ReportsHeader from "./components/ReportsHeader";
import WeeklyBusinessBrief from "./components/WeeklyBusinessBrief";

const Page = () => (
  <div className="w-full flex flex-col gap-8 items-start">
    <div className="flex w-full flex-col gap-5.75 items-stretch">
      <ReportsHeader />
    </div>
    <WeeklyBusinessBrief />
  </div>
);

export default Page;
