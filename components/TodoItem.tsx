"use client";

import { updateCompletedTodo, deleteTodo, editTodo } from "@/lib/actions";
import { Card, CardContent, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Pen, Trash } from "lucide-react";
import { KeyboardEvent, useState } from "react";
import { Input } from "./ui/input";

type ItemProps = {
    id: string;
    title: string;
    completed: boolean;
};

export default function TodoItem(props: ItemProps) {
    const [edit, setEdit] = useState<boolean>(false);
    const [title, setTitle] = useState<string>(props.title);

    const handleSave = async () => {
        await editTodo(props.id, title);
        setEdit(false);
    };

    const handleKeyDown = async (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            if (title.length === 0) {
                setEdit(false);
                setTitle(props.title);
                return;
            }

            handleSave();
        } else if (e.key === "Escape") {
            setTitle(props.title);
            setEdit(false);
        }
    };

    const handleBlur = async () => {
        if (title.length === 0) {
            setEdit(false);
            setTitle(props.title);
            return;
        }

        handleSave();
    };

    return (
        <Card className="mb-2 lg:min-w-xl">
            <CardContent className="flex flex-row items-center gap-2">
                <Checkbox
                    className="hover:cursor-pointer"
                    checked={props.completed}
                    onCheckedChange={(value) =>
                        updateCompletedTodo(props.id, value)
                    }
                ></Checkbox>
                <div className="flex flex-row items-center">
                    <CardTitle
                        className="flex flex-row items-center"
                        onDoubleClick={() => setEdit(true)}
                    >
                        <span className="mr-2 text-sm font-light text-gray-400">
                            {props.id}
                        </span>
                        {edit === false ? (
                            <span className="cursor-text select-none">
                                {title}
                            </span>
                        ) : (
                            <Input
                                autoFocus
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                onBlur={handleBlur}
                                onKeyDown={handleKeyDown}
                                className="md:text-md h-8 rounded-none border-0 px-0 shadow-none focus-visible:ring-0"
                            />
                        )}
                    </CardTitle>
                </div>
                <div className="ml-auto flex flex-row gap-2">
                    <Button
                        className="hover:cursor-pointer"
                        variant="ghost"
                        size="icon"
                        onClick={() => setEdit(true)}
                    >
                        <Pen className="text-gray-400" />
                    </Button>
                    <Button
                        className="hover:cursor-pointer"
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteTodo(props.id)}
                    >
                        <Trash className="text-gray-400" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
