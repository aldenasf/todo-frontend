"use client";

import { updateCompletedTodo, deleteTodo, editTodo } from "@/lib/actions";
import { Card, CardContent, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Pen, Trash } from "lucide-react";
import { useState } from "react";
import { Input } from "./ui/input";

type ItemProps = {
	id: string;
	title: string;
	completed: boolean;
};

export default function Item(props: ItemProps) {
    const [edit, setEdit] = useState<boolean>(false);
    const [title, setTitle] = useState<string>(props.title);

	return (
        <Card className="mb-2 lg:min-w-xl">
            <CardContent className="flex flex-row gap-2 items-center">
                <Checkbox className="hover:cursor-pointer" checked={props.completed} onCheckedChange={(value) => updateCompletedTodo(props.id, value)}></Checkbox>
                <div className="flex flex-row items-center">
                    <span className="text-sm text-gray-500 mr-1">{props.id}</span>
                    <CardTitle>
                    {
                        edit === false 
                            ? title
                            : <Input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} onBlur={async (e) => {
                                await editTodo(props.id, e.target.value);
                                setEdit(false);
                            }} />
                    }
                    </CardTitle>
                </div>
                <div className="flex flex-row gap-2 ml-auto">
                    <Button className="hover:cursor-pointer" variant="ghost" size="icon" onClick={() => setEdit(true)}>
                        <Pen />
                    </Button>
                    <Button className="hover:cursor-pointer" variant="ghost" size="icon" onClick={() => deleteTodo(props.id)}>
                        <Trash />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
