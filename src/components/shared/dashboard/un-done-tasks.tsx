import { Card, CardContent } from "@/components/ui/card";
import { CheckIcon, OctagonAlertIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const tasks = [
    { id: 1, title: "طراحی ست اداری ۲", amount: "۴،۰۰۰،۰۰۰", status: "بحرانی" },
    { id: 2, title: "طراحی ست اداری ۳", amount: "۳،۲۰۰،۰۰۰", status: "بحرانی" },
    { id: 3, title: "طراحی ست اداری ۴", amount: "۲،۵۰۰،۰۰۰", status: "بحرانی" },
];

const UnDoneTasks = () => {
    return (
        <Card className="bg-card border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <CardContent className="flex flex-col p-4 gap-4">
                <p className="text-sm font-medium text-foreground">
                    تسک های انجام نشده
                </p>

                <ul className="flex flex-col divide-y divide-border/50">
                    {tasks.map((task) => (
                        <li
                            key={task.id}
                            className="flex flex-wrap md:flex-nowrap items-center justify-between gap-1 py-1"
                        >
                            {/* Task Title */}
                            <span className="flex items-center gap-2 flex-1 min-w-[180px]">
                                <OctagonAlertIcon className="w-4 h-4 text-destructive flex-shrink-0" />
                                <span className="truncate">{task.title}</span>
                            </span>

                            {/* Amount */}
                            <p className="text-sm font-medium text-foreground">
                                {task.amount}
                            </p>

                            {/* Status */}
                            <Badge
                                variant="outline"
                                className="border border-destructive text-destructive bg-destructive/10"
                            >
                                {task.status}
                            </Badge>

                            {/* Action */}
                            <Button
                                size="icon"
                                variant="ghost"
                            >
                                <CheckIcon className="w-4 h-4" />
                            </Button>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
};

export default UnDoneTasks;
