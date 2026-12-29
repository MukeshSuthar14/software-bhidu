import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <PageHeader
      title="Wrong turn, bhidu"
      description="No road goes here. The link may be old or mistyped."
    >
      <Link href="/" className="btn btn-brand mt-6">
        Go to the home page
      </Link>
    </PageHeader>
  );
}
