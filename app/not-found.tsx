import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="py-section">
      <h1 className="text-h1 max-w-[16ch]">That page doesn&apos;t exist.</h1>
      <p className="text-lead text-muted mt-4 max-w-xl">
        The homepage is a good place to start.
      </p>
      <div className="mt-6">
        <ButtonLink href="/" variant="secondary">
          Homepage
        </ButtonLink>
      </div>
    </Container>
  );
}
