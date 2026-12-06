import Link from "next/link";

export default function NotFound() {
  return (
    <section className="text-center h-screen flex flex-col items-center justify-center gap-5 relative">
      <h1 className="text-3xl font-bold">ARE YOU LOST?</h1>
      <p>We are all.</p>
      <Link href="/today" className="mt-10 cursor-pointer underline">Go to Today's quote</Link>
    </section>
  )
}
