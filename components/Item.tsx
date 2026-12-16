"use client";

import { updateTodo, deleteTodo } from "@/lib/actions";
import { Card, CardContent, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Pen, Trash } from "lucide-react";

type ItemProps = {
	id: string;
	title: string;
	completed: boolean;
};

export default function Item(props: ItemProps) {
	return (
        <Card className="mb-2 lg:min-w-xl">
            <CardContent className="flex flex-row gap-2 items-center">
                <Checkbox className="hover:cursor-pointer" checked={props.completed} onCheckedChange={(value) => updateTodo(props.id, value)}></Checkbox>
                <div className="flex flex-row">
                    <span className="text-sm text-gray-500 mr-1">{props.id}</span>
                    <CardTitle>{props.title}</CardTitle>
                </div>
                <div className="flex flex-row gap-2 ml-auto">
                    <Button className="hover:cursor-pointer" variant="ghost" size="icon">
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
