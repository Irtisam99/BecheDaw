import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl space-y-4 p-10">
      <h1 className="font-heading text-4xl font-bold text-primary">Bechedaw</h1>
      <p className="text-muted-foreground">৳28,500 | বেচে দাও</p>
      <div className="flex gap-3">
        <Button>Main button</Button>
        <Button className="bg-marigold text-marigold-foreground hover:bg-marigold/90">
          Start selling
        </Button>
      </div>
    </main>
  );
}
