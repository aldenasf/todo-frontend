"use server";
import { revalidatePath } from "next/cache";
import { APIResponse, Todo } from "./api";

const BASE_URL = process.env.API_URL;

export async function updateCompletedTodo(id: string, completed: boolean) {
    const response = await fetch(BASE_URL + "/todo/" + id, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed }),
    });

    if (!response.ok) {
        throw new Error("Failed to update todo");
    }

    const result: APIResponse<Todo> = await response.json();

    revalidatePath("/");
    return result.data;
}

export async function deleteTodo(id: string) {
    const response = await fetch(BASE_URL + "/todo/" + id, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error("Failed to update todo");
    }

    const result: APIResponse<Todo> = await response.json();

    revalidatePath("/");
    return result.data;
}

export async function editTodo(id: string, title: string) {
    const response = await fetch(BASE_URL + "/todo/" + id, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
    });

    if (!response.ok) {
        throw new Error("Failed to update todo");
    }

    const result: APIResponse<Todo> = await response.json();

    revalidatePath("/");
    return result.data;
}

export async function createTodo(title: string) {
    const response = await fetch(BASE_URL + "/todo/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
    });

    if (!response.ok) {
        throw new Error("Failed to update todo");
    }

    const result: APIResponse<Todo> = await response.json();

    revalidatePath("/");
    return result.data;
}
