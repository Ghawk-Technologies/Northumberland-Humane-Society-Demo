import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GetInvolvedTabs from "@/components/GetInvolvedTabs";

export const metadata: Metadata = {
  title: "Get Involved | Northumberland Humane Society",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved"
        title="There's a place for you here"
        subtitle="Donate, volunteer, foster, or shop our wishlist — every kind of help matters."
      />
      <section className="px-4 py-20 sm:px-6">
        <GetInvolvedTabs />
      </section>
    </>
  );
}
