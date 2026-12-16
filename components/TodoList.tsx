"use server";

import { getTodos } from "@/lib/api";
import TodoItem from "./TodoItem";
import TodoCreate from "./TodoCreate";

export async function TodoList() {
    const todo = await getTodos();
    return (
        <>
            {todo.map((t) => {
                return <TodoItem {...t} key={t.id}></TodoItem>;
            })}
            <TodoCreate />
        </>
    );
}
