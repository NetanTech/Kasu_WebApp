import DashboardContent from "./DashboardContent";
import DashboardHeader from "./components/dashboardSummary/DashboardHeader";

const Page = () => {
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <DashboardContent header={<DashboardHeader />} />
    </div>
  );
};

export default Page;
