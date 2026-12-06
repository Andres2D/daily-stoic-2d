import Link from "next/link";

export default function Home() {
  return (
    <section className="text-center h-screen flex flex-col items-center justify-center gap-5 relative">
      <h3 className="font-bold text-xl">THE</h3>
      <h1 className="text-5xl font-bold">DAILY STOIC</h1>
      <div>
        <p className="mb-0 pb-0">RYAN HOLIDAY</p>
        <p>and STEPHEN HANSELMAN</p>
      </div>
      <Link href="/today" className="mt-10 cursor-pointer underline">Today</Link>
      <p className="absolute bottom-0">Developed by Andres2D</p>
    </section>
  );
}
