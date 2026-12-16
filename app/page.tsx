import { TodoList } from "@/components/TodoList";
import { Suspense } from "react";


export default function Home() {
	return (
		<main className="flex justify-center">
			<div className="flex flex-col">
				<Suspense fallback={<div>Loading...</div>}>
					<TodoList></TodoList>
				</Suspense>
			</div>
		</main>
	);
}
