"use client";

import dynamic from "next/dynamic";
import GlobalReachSkeleton from "./GlobalReachSkeleton";

const GlobalReach = dynamic(() => import("./GlobalReach"), {
  ssr: false,
  loading: () => <GlobalReachSkeleton />,
});

export default function GlobalReachSection() {
  return <GlobalReach />;
}
