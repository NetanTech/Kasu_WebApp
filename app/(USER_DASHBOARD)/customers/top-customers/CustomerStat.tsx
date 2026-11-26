"use client";
import React from "react";
import { motion } from 'motion/react'

interface CustomerStatProps {
  name: string;
  price: number;
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    currencyDisplay: "narrowSymbol",
    notation: "standard",
  }).format(value);
}

// Deterministic so the chart is stable across prerender and hydration.
function getBarWidth(price: number) {
  return `${Math.min(90, Math.max(50, Math.round(50 + (price / 1_500_000) * 40)))}%`;
}

const CustomerStat = ({ ...props }: CustomerStatProps) => {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="w-full flex items-center justify-between">
        <p className="body-xsmall-medium text-black">{props.name}</p>
        <p className="body-small-semibold text-black">{formatNumber(props.price)}</p>
      </div>

      <div className="w-full h-2 rounded-full overflow-hidden relative bg-grey-50">
        <motion.div
        initial = {{
          width: 0
        }}
        animate={{
          width: getBarWidth(props.price),
        }}
          className="absolute rounded-full inset-0 h-full bg-blue-500"
          
        />
      </div>
    </div>
  );
};

export default CustomerStat;
