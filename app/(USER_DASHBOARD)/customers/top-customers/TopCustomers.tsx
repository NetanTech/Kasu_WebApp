import React from "react";
import CustomerStat from "./CustomerStat";

const customers = [
        {
            name: 'Bola Foods',
            price: 1450000
        },
        {
            name: 'Sunrissw Hotel',
            price: 920000
        },
        {
            name: 'Grace Mart',
            price: 450000
        },
        {
            name: 'Eko Canteen',
            price: 340000
        },
        {
            name: 'Ngozi Retail',
            price: 520000
        },
]

const TopCustomers = () => {
  return (
    <div className="p-5 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-2">
        <div className="flex flex-col">
            <h6 className="font-medium text-black">Top customers</h6>
            <p className="body-xsmall-regular">By spend this period</p>
        </div>

        <div className="flex flex-col w-full gap-6">
            {
                customers.map((customer, id) => (
                    <CustomerStat key={id} { ...customer }/>
                ))
            }
        </div>
    </div>
  );
};

export default TopCustomers;
