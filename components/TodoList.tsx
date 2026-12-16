"use server";

import { getTodos } from "@/lib/api";
import Item from "./Item";

export async function TodoList() {
    const todo = await getTodos()
    return todo.map((t) => {
        return <Item {...t} key={t.id}></Item>;
    })
}