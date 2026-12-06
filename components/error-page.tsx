import Link from "next/link";

export default function ErrorPage() {
  return (
    <section className="text-center h-screen flex flex-col items-center justify-center gap-5 relative">
      <h1 className="text-3xl font-bold">SOMETHING WENT WRONG</h1>
      <p>Sorry bro.</p>
      <Link href="/today" className="mt-10 cursor-pointer underline">Go to Today's quote</Link>
      <div className="flex mt-10 gap-5">
        <Link href="/" className="cursor-pointer underline">Go to Main page</Link><span>{'<'}- this one always works</span>
      </div>
    </section>
  )
}
