import Link from "next/link";

export default function notfound() {
    return (
        <main className="flex flex-col w-full items-center justify-center text-center p-4">
            <h1 className="text-5xl font-semibold animate-bounce">404</h1>
            <p>The page you are looking for is not found!</p>
            <Link href="/" className="btn btn-primary trns my-4">Go Back to Home</Link>
        </main>
    )
}