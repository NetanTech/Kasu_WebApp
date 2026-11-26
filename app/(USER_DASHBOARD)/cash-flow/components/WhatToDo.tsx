"use client";
import { div } from "motion/react-client";
import React from "react";

interface Todo {
    text: string,
    sub: string,
}

const todos: Todo[] = [
    {
        text: 'More cash went out than came in.',
        sub: 'Look at withdrawals, personal spending and unpaid sales first.',
    },
    {
        text: '₦1,281,421 of sales is still unpaid.',
        sub: 'Collecting it would improve your cash straight away.',
    },
]

const WhatToDo = () => {
  return (
    <div className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-3">
      <div className="flex flex-col ">
        <p className="body-large-medium text-black">What to do</p>
      </div>

      <div className="flex flex-col gap-4 w-full">
        {
            todos.map(({ text, sub }, id) => (
                <div className="p-4 rounded-lg flex flex-col border border-[#e7e7e7]" key={id}>
                    <p className="body-medium-medium text-black ">{ text }</p>
                    <p className="text-grey-300 body-xsmall-regular">{ sub }</p>
                </div>
            ))
        }
      </div>

      <p className="text-grey-400 body-xxsmall-regular">Cash is estimated from paid sales and recorded spending. Bank balances are not connected yet.</p>
    </div>
  );
};

export default WhatToDo;
