import Link from "next/link";

const links = {
    Home: "/",
};

export default function Navbar() {
    return (
        <nav className="my-8 flex flex-row justify-center px-4">
            <Link className="font-excalifont p-2 text-4xl" href="/">
                TODO App
            </Link>
        </nav>
    );
}
