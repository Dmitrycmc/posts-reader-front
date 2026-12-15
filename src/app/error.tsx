"use client";

import { Heading } from "@/components/heading";
import { useMessages } from "@/components/locale-provider";
import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ retry }: { retry: () => void }) {
  const messages = useMessages();
  return (
    <PageContainer>
      <Heading level={1} className="mb-2">
        {messages.error.title}
      </Heading>
      <p role="alert" className="mb-4 text-muted-foreground sm:mb-6">
        {messages.error.message}
      </p>
      <Button onClick={() => retry()}>{messages.error.retryButton}</Button>
    </PageContainer>
  );
}
