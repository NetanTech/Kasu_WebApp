import { Suspense } from "react";
import { connection } from "next/server";

const getTime = () => {
  const hourNow = new Date().getHours();
  if (hourNow < 12) return "Good Morning";
  if (hourNow < 18) return "Good Afternoon";
  return "Good Evening";
};

const Greeting = async () => {
  await connection();

  return <h5 className="font-medium">{getTime()}, John Doe</h5>;
};

const DashboardHeader = () => {
  return (
    <div className="flex flex-col gap-2 items-start">
      <Suspense fallback={<h5 className="font-medium">Hello, John Doe</h5>}>
        <Greeting />
      </Suspense>
      <p className="body-xsmall-medium text-grey-300">
        {"Here's how your business is doing this month."}
      </p>
    </div>
  );
};

export default DashboardHeader;
