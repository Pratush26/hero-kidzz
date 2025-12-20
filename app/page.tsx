import { auth } from "@/auth";

export default async function Home() {
  const session = await auth()
  console.log(session)
  return (
    <main>
      <p>This is homepage</p>
      <h1 className="text-4xl font-semibold">Welcome to Hero Kidzz</h1>
    </main>
  );
}
