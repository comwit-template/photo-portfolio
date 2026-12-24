import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-end gap-1 bg-shade p-8 text-[15px] font-medium text-ink">
      <h1>없는 페이지예요.</h1>
      <Link href="/" className="flex min-h-11 items-center underline underline-offset-[5px]">
        첫 화면으로
      </Link>
    </main>
  );
}
