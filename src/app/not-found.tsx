import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <PageHeader
        title="Wrong platform, bhidu"
        description="This page doesn't exist. The link may be old or mistyped."
      />
      <Link href="/" className="btn btn-primary">
        Go to the home page
      </Link>
    </section>
  );
}
