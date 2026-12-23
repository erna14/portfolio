"use client";

import dynamic from "next/dynamic";

const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });
const ClickSpark = dynamic(() => import("./ClickSpark"), { ssr: false });

export default function ClientEffects() {
  return (
    <>
      <CustomCursor />
      <ClickSpark sparkCount={6} />
    </>
  );
}
