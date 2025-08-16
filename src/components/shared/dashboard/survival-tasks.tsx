import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CircularProgress } from "@/components/ui/circular-progress";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { CheckIcon, HandCoinsIcon, ListTodoIcon } from "lucide-react";

const tasks = [
    {
        id: 1,
        title: "خوراک بازه دوم",
        amount: "-2,000,000",
        progress1: {
            value: 100,
            completed: true,
            progressClassName: "stroke-green-400 stroke-4",
        },
        time: "1:10:14:18",
        progress2: {
            value: 12,
            progressClassName: "stroke-destructive stroke-4",
        },
    },
    {
        id: 2,
        title: "خوراک بازه سوم",
        amount: "-2,000,000",
        progress1: {
            value: 10,
            completed: true,
            progressClassName: "stroke-green-400 stroke-4",
        },
        time: "12:45:00",
        progress2: {
            value: 35,
            progressClassName: "stroke-destructive stroke-4",
        },
    },
    {
        id: 3,
        title: "وام شماره 3",
        amount: "-1,500,000",
        progress1: {
            value: 45,
            progressClassName: "stroke-green-400 stroke-4",
        },
        time: "09:30:12",
        progress2: {
            value: 50,
            progressClassName: "stroke-destructive stroke-4",
        },
    },
];

const SurvivalTasks = () => {
    return (
        <div className="flex flex-col gap-4">
            {/* Section Header */}
            <h4 className="pr-4 flex items-center text-muted-foreground text-base gap-2">
                <HandCoinsIcon className="w-5 h-5" />
                بقا
            </h4>

            {/* Card */}
            <Card className="border border-[#dddddd] dark:border-[#444444]">
                <CardContent>
                    <Table>
                        <TableBody>
                            {tasks.map((task) => (
                                <TableRow
                                    key={task.id}
                                    className="border-none hover:bg-accent/35"
                                >
                                    {/* Task Icon */}
                                    <TableCell className="w-6 text-muted-foreground">
                                        <ListTodoIcon className="w-4 h-4" />
                                    </TableCell>

                                    {/* Task Title */}
                                    <TableCell>{task.title}</TableCell>

                                    {/* Amount */}
                                    <TableCell>{task.amount}</TableCell>

                                    {/* First Progress */}
                                    <TableCell>
                                        <CircularProgress
                                            size={50}
                                            showLabel
                                            baseClassName="stroke-accent stroke-4"
                                            labelClassName="text-muted-foreground"
                                            {...(task.progress1.value === 100
                                                ? { completed: true }
                                                : task.progress1)}
                                        />
                                    </TableCell>

                                    {/* Time */}
                                    <TableCell className="text-muted-foreground">
                                        {task.time}
                                    </TableCell>

                                    {/* Second Progress */}
                                    <TableCell>
                                        <CircularProgress
                                            size={50}
                                            showLabel
                                            baseClassName="stroke-accent stroke-4"
                                            labelClassName="text-muted-foreground"
                                            {...(task.progress2.value === 100
                                                ? { completed: true }
                                                : task.progress2)}
                                        />
                                    </TableCell>

                                    {/* Action Button */}
                                    <TableCell>
                                        <Button size="icon" variant="ghost">
                                            <CheckIcon className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default SurvivalTasks;
