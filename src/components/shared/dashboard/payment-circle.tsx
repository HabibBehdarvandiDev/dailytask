import { Card, CardContent } from "@/components/ui/card";
import { AnimatedCircularProgressBar } from "@/components/magicui/animated-circular-progress-bar";
import { DatabaseIcon } from "lucide-react";

const PaymentCircle = () => {
    return (
        <Card className="flex bg-card border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <CardContent className="flex flex-col md:flex-row justify-between items-center w-full gap-6">
                {/* Wallet Info */}
                <div className="flex flex-col space-y-2 text-right h-full py-8">
                    <p className="text-sm text-foreground">بازپرداخت چرخه</p>
                    <h4 className="text-3xl font-bold tracking-tight text-foreground">
                        12،000،000
                    </h4>
                </div>

                {/* Progress Section */}
                <div className="flex flex-col items-center gap-3">
                    <div className="relative">
                        <AnimatedCircularProgressBar
                            max={100}
                            min={0}
                            value={75}
                            gaugePrimaryColor="var(--chart-3)"
                            gaugeSecondaryColor="rgba(0, 0, 0, 0.1)"
                        />
                    </div>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                        12،000،000 | 17،000،000
                        <DatabaseIcon className="w-4 h-4 text-muted-foreground" />
                    </p>
                </div>
            </CardContent>
        </Card>
    );
};

export default PaymentCircle;
