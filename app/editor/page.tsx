import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import { EditorShell } from "@/components/editor/editor-shell";

export const metadata: Metadata = {
  title: "Workspace — Ghost AI",
};

export default async function EditorPage() {
  await auth.protect();

  return <EditorShell />;
}
