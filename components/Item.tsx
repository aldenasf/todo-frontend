import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";

type ItemProps = {
	id: string;
	title: string;
	completed: boolean;
};

export default function Item(props: ItemProps) {
	return (
        <Card>
            <CardContent className="flex flex-row gap-2 items-center">
                <Checkbox checked={props.completed}></Checkbox>
                <div className="flex flex-col">
                    <CardTitle>{props.title}</CardTitle>
                </div>
            </CardContent>
        </Card>
    );
}
