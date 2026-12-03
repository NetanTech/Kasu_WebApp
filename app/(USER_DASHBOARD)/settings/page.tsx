"use client";
import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { useIsomorphicLayoutEffect } from "@/app/lib/hooks/useIsomorphicLayoutEffect";
import GeneralSettings from "./components/general/GeneralSettings";
import AlertSetings from "./components/alert/AlertSetings";
import ProductSettings from "./components/product/ProductSettings";
import CategoriesSettings from "./components/categories/CategoriesSettings";
import DataAndPrivacySettings from "./components/data-and-privacy/DataAndPrivacySettings";

const tabs = ["general", "alert", "products", "categories", "data and privacy"];

const Page = () => {
  const [activeTab, setActiveTab] = useState("general");
  const filterRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  const activeIndex = tabs.findIndex((t) => t === activeTab);

  useIsomorphicLayoutEffect(() => {
    const updateIndicator = () => {
      const activeButton = buttonRefs.current[activeIndex];
      const container = filterRef.current;

      if (!activeButton || !container) {
        setIndicatorStyle({ left: 0, width: 0 });
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();

      setIndicatorStyle({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
      });
    };

    updateIndicator();

    const container = filterRef.current;
    if (!container) return;

    const observer = new ResizeObserver(updateIndicator);
    observer.observe(container);
    window.addEventListener("resize", updateIndicator);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeIndex]);

  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.75">
        <div className="flex flex-col w-full gap-4">
          <div className="flex flex-col gap-1.5 items-start">
            <h5 className="text-black font-semibold">Settings</h5>
            <p className="body-xsmall-medium text-grey-300">
              Everything that shapes how KASU works for you.
            </p>
          </div>

          {/* Tab group */}
          <div
          ref={ filterRef }
           className="relative flex items-center gap-2 rounded-xl overflow-x-auto bg-white p-1.5 md:w-auto border border-[#e7e7e7] md:max-w-fit">
            <motion.span
              aria-hidden="true"
              className="absolute top-1.5 bottom-1.5 z-0 rounded-lg bg-blue-500 transition-[left,width] duration-150 ease-in-out motion-reduce:transition-none"
              style={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
                opacity: indicatorStyle.width ? 1 : 0,
              }}
              layout
            />
            {tabs.map((tab, i) => {
              const isActive = tab === activeTab;
              return (
                <motion.button
                  ref={(element) => {
                    buttonRefs.current[i] = element;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`relative z-10 flex min-h-10 md:flex-1 shrink-0 items-center justify-center ${
                    isActive
                      ? "body-xsmall-medium text-white"
                      : "body-xsmall-regular text-grey-400 hover:text-black"
                  }  gap-2 rounded-lg capitalize px-2 py-2 md:flex-none md:px-4`}
                  key={i}
                >
                  {tab}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {activeTab === "general" && <GeneralSettings />}
      {activeTab === "alert" && <AlertSetings />}
      {activeTab === "products" && <ProductSettings />}
      {activeTab === "categories" && <CategoriesSettings />}
      {activeTab === "data and privacy" && <DataAndPrivacySettings />}
    </div>
  );
};

export default Page;
