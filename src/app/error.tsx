"use client";

import { Button } from "@/components/ui/button";
import { ru } from "@/messages/ru";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
      <h1 className="mb-2 text-2xl font-semibold">{ru.error.title}</h1>
      <p role="alert" className="mb-6 text-muted-foreground">
        {ru.error.message}
      </p>
      <Button onClick={() => retry()}>{ru.error.retryButton}</Button>
    </main>
  );
}
