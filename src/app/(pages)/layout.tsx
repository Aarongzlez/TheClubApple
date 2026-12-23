import { PageBar } from "@/components/page-bar";

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="content">{children}</main>
      <PageBar />
    </>
  );
}
