import Image from "next/image";

export default function loading() {
    return (
        <div className="flex w-full min-h-screen items-center justify-center">
            <p className="flex gap-1 text-4xl font-semibold">
                L
                <Image src={"/assets/logo.png"} height={30} width={30} style={{ objectFit: "contain" }} alt="Logo" className="animate-spin" />
                ading
            </p>
        </div>
    )
}