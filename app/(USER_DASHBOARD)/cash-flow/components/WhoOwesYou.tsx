"use client"
import Button from "@/app/components/ui/Button";
import React from "react";
import { formatNumber } from "../../customers/top-customers/CustomerStat";

interface CustomerDetails {
  CusName: string;
  price: number;
}

const customers: CustomerDetails[] = [
  {
    CusName: "Bola Foods",
    price: 340598,
  },
  {
    CusName: "Ade Kitchen",
    price: 400000,
  },
  {
    CusName: "Bola Farm",
    price: 100000,
  },
];

const WhoOwesYou = () => {
  return (
    <div className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-2">
      <p className="body-large-medium text-black">Who owes you</p>

      <div className="flex flex-col w-full gap-4">
        {customers.map(({ CusName, price }, id) => (
          <div className="flex items-center w-full justify-between" key={id}>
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
    </div>
  );
};

export default WhoOwesYou;
