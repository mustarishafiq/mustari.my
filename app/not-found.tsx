import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap band">
      <h1>This page doesn’t exist.</h1>
      <p className="mt-6 text-mist">The address may have changed. Everything on this site is on the home page.</p>
      <p className="mt-6"><Link className="text-link" href="/">Go to the home page</Link></p>
    </main>
  );
}
