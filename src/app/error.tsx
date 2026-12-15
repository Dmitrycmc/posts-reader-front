"use client";

import { useMessages } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ retry }: { retry: () => void }) {
  const messages = useMessages();
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-4 sm:px-6 sm:py-6">
      <h1 className="mb-2 text-xl sm:text-2xl font-semibold">
        {messages.error.title}
      </h1>
      <p role="alert" className="mb-4 text-muted-foreground sm:mb-6">
        {messages.error.message}
      </p>
      <Button onClick={() => retry()}>{messages.error.retryButton}</Button>
    </main>
  );
}
