"use client";

import { Users } from "lucide-react";
import Button from "@/app/components/ui/Button";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "@/lib/formatters";
import { owingCustomers } from "./whoOwesYou.data";

type WhoOwesYouProps = {
  state?: DataState;
};

const WhoOwesYou = ({ state = "default" }: WhoOwesYouProps) => {
  return (
    <div
      aria-busy={state === "loading"}
      className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-2"
    >
      <p className="body-large-medium text-black">Who owes you</p>

      {state === "loading" ? (
        <div aria-hidden className="flex flex-col w-full gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center w-full justify-between"
            >
              <Skeleton className="h-4 w-24 bg-grey-50" />
              <div className="flex items-center gap-4">
                <Skeleton className="h-4 w-20 bg-grey-50" />
                <Skeleton className="h-8 w-20 rounded-lg bg-grey-50" />
              </div>
            </div>
          ))}
        </div>
      ) : state === "empty" ? (
        <EmptyState
          icon={Users}
          title="Nobody owes you"
          description="Customers with unpaid balances will be listed here."
        />
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your outstanding balances." />
      ) : (
        <div className="flex flex-col w-full gap-4">
          {owingCustomers.map(({ CusName, price }, id) => (
            <div
              className="flex items-center w-full justify-between"
              key={id}
            >
              <p className="body-xsmall-regular">{CusName}</p>

              <div className="flex items-center gap-4">
                <p className="body-xsmall-semibold text-black">
                  {formatNumber(price)}
                </p>

                <Button
                  size="sm"
                  variant="secondary"
                  className="border-blue-50 text-blue-500"
                >
                  Mark Paid
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WhoOwesYou;
