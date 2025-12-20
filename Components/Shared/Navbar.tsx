import Link from "next/link";
import NavLink from "../NavLink";
import Image from "next/image";

export default function Navbar() {
    return (
        <section className="bg-(--primary) text-white w-full">
            <nav className="flex items-center justify-between w-11/12 mx-auto py-4 text-sm font-medium">
                <Link href="/" className="flex gap-2 items-center">
                    <Image src={"/assets/logo.png"} height={40} width={40} style={{ objectFit: "contain" }} alt="Logo" className="" />
                    <h5 className="text-2xl font-semibold">Hero Kidzz</h5>
                </Link>
                <div className="space-x-2">
                    <NavLink href="/">Home</NavLink>
                    <NavLink href="/all-products">All Products</NavLink>
                </div>
                <div className="space-x-2">
                    <NavLink href="/register">Register</NavLink>
                    <NavLink href="/login">Login</NavLink>
                </div>
            </nav>
        </section>
    )
}