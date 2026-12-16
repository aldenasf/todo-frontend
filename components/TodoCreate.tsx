"use client";

import { createTodo } from "@/lib/actions";
import { Card, CardContent, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { KeyboardEvent, useState } from "react";
import { Input } from "./ui/input";

export default function TodoCreate() {
    const [creating, setCreating] = useState<boolean>(false);
    const [title, setTitle] = useState<string>("");

    const handleBlur = () => {
        setCreating(false);
        if (title.length === 0) return;

        setTitle("");
        createTodo(title);
    };

    const handleKeydown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (title.length === 0) return;

        if (e.key === "Enter") {
            createTodo(title);
            setTitle("");
            setCreating(false);
            setCreating(true);
        } else if (e.key === "Escape") {
            setTitle("");
            setCreating(false);
        }
    };

    return creating ? (
        <Card className="mb-2 lg:min-w-xl">
            <CardContent className="flex flex-row items-center gap-2">
                <Checkbox checked={false}></Checkbox>
                <div className="flex flex-row items-center">
                    <CardTitle>
                        <Input
                            className="border-0 shadow-none focus-visible:ring-0"
                            autoFocus
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            onBlur={handleBlur}
                            onKeyDown={handleKeydown}
                        />
                    </CardTitle>
                </div>
            </CardContent>
        </Card>
    ) : (
        <Card
            onClick={() => setCreating(true)}
            className="mb-2 h-16 cursor-text justify-center border-0 bg-gray-200 opacity-30 -outline-offset-1 outline-gray-300 outline-dashed lg:min-w-xl"
        >
            <CardContent className="flex flex-row items-center gap-2">
                <Checkbox checked={false}></Checkbox>
                <div className="flex flex-row items-center">
                    <CardTitle>
                        <span>Click to create a new todo</span>
                    </CardTitle>
                </div>
            </CardContent>
        </Card>
    );
}
