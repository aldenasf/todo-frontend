import Item from "@/components/Item";
import { getTodos } from "@/lib/api";


export default async function Home() {
	const todo = await getTodos()
	
	return (
		<main className="flex justify-center">
			<div className="flex flex-col">
				{todo.map((t) => {
					return <Item {...t} key={t.id}></Item>;
				})}
			</div>
		</main>
	);
}
