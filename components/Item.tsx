"use client";

import { updateTodo } from "@/lib/actions";
import { Card, CardContent, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";

type ItemProps = {
	id: string;
	title: string;
	completed: boolean;
};

export default function Item(props: ItemProps) {
	return (
        <Card className="mb-2 lg:min-w-xl">
            <CardContent className="flex flex-row gap-2 items-center">
                <Checkbox checked={props.completed} onCheckedChange={(value) => updateTodo(props.id, value)}></Checkbox>
                <div className="flex flex-col">
                    <CardTitle>{props.title}</CardTitle>
                </div>
            </CardContent>
        </Card>
    );
}
