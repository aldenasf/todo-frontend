import Link from "next/link";

const links = {
	Home: "/",
};

export default function Navbar() {
	return (
		<nav className="flex flex-row bg-teal-600 justify-between px-4">
			<div className="flex flex-row items-center">
				<Link className="p-2 text-2xl font-bold text-white" href="/">
					TODO App
				</Link>
			</div>
			<div className="flex flex-row items-center">
				{Object.entries(links).map(([key, value]) => {
					return (
						<Link
							className="p-4 text-lg transition-colors duration-100 hover:bg-teal-700 text-white"
							href={value}
							key={key}
						>
							{key}
						</Link>
					);
				})}
			</div>
		</nav>
	);
}
