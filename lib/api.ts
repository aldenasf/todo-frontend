const BASE_URL = process.env.API_URL;

export type APIResponse<T> = {
    success: boolean,
    message: string,
    data?: T
}

export type Todo = {
    id: string;
    title: string;
    completed: boolean;
    created_at: Date;
    updated_at: Date;
}

export async function getTodos(): Promise<Todo[]> {
    const response = (await fetch(BASE_URL + "/todo?sortBy=created_at&order=desc", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    }))

    if (!response.ok) {
        throw new Error("Failed to fetch todos");
    }

    const result: APIResponse<Todo[]> = await response.json();

    return result.data ?? [];
}