import { Button } from "@/components/ui/button";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export default function Home() {
    return (
        <div
            className={cn(
                "flex min-h-screen flex-col items-center justify-center p-8 bg-base text-copy-primary",
            )}
        >
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-brand" />
                        <span>Ghost AI</span>
                    </CardTitle>
                    <CardDescription>
                        Collaborative system design workspace
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Tabs defaultValue="preview">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="preview">Preview</TabsTrigger>
                            <TabsTrigger value="details">Details</TabsTrigger>
                        </TabsList>
                        <TabsContent value="preview" className="space-y-3 pt-2">
                            <Input placeholder="System name..." />
                            <Textarea placeholder="System description..." />
                        </TabsContent>
                        <TabsContent value="details" className="pt-2">
                            <ScrollArea className="h-24 rounded-lg border border-border p-2">
                                <p className="text-xs text-copy-muted">
                                    System architecture specifications and
                                    collaborative canvas primitives initialized.
                                </p>
                            </ScrollArea>
                        </TabsContent>
                    </Tabs>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                                About
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>
                                    Ghost AI Design System
                                </DialogTitle>
                                <DialogDescription>
                                    Primitive components and dark theme tokens
                                    are configured.
                                </DialogDescription>
                            </DialogHeader>
                        </DialogContent>
                    </Dialog>
                    <Button size="sm">Get Started</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
