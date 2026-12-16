"use client";
import {
  authContainer,
  authExit,
  authItem,
} from "@/app/components/animations/auth";
import { MainVerify } from "@/app/components/svgs/motionsvgs";
import { ArrowRight, Google } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import Button2Icons from "@/app/components/ui/Button2Icons";
import { authEnabled } from "@/app/lib/api/config";
import { motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SuccessStep = () => {
  const router = useRouter();
  const live = authEnabled();

  return (
    <motion.div
      variants={authContainer}
      initial="hidden"
      animate="visible"
      exit={authExit}
      className="flex flex-col gap-6 items-center justify-center text-center"
    >
      <motion.div variants={authItem}>
        <MainVerify />
      </motion.div>
      <motion.h1 variants={authItem} className="auth-title text-[#0D0D0D]">
        {live ? (
          <>
            You are ready to go!
            <br /> Set up your business next.
          </>
        ) : (
          <>
            You are ready to go!
            <br /> Check your email to begin.
          </>
        )}
      </motion.h1>

      <motion.p
        variants={authItem}
        className="body-medium-regular text-grey-300"
      >
        {live
          ? "Your account is created. Continue to onboarding to add your business."
          : "We have sent a verification link to your email address. Click the link to activate your account."}
      </motion.p>

      {live ? (
        <motion.div variants={authItem} className="w-full">
          <Button
            type="button"
            size="lg"
            variant="primary"
            className="w-full"
            onClick={() => router.push("/onboarding")}
          >
            Continue to onboarding
          </Button>
        </motion.div>
      ) : (
        <motion.div variants={authItem} className="flex w-full justify-center">
          <Button2Icons
            size="sm"
            variant="social"
            className="w-[90%] rounded-xl hover:bg-transparent"
            leftIcon={<Google className="h-4 w-4" />}
            rightIcon={<ArrowRight className="h-4 w-4 text-grey-300" />}
          >
            <p className="body-small-medium">Open Gmail</p>
          </Button2Icons>
        </motion.div>
      )}

      <motion.div variants={authItem}>
        <Link
          href="/login"
          className="underline body-medium-regular text-blue-300 hover:text-blue-400"
        >
          Back to Sign In
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default SuccessStep;
