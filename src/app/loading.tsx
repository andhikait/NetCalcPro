import { Skeleton } from "@/components/ui/skeleton"
import { Cable } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <header className="py-8 px-4 text-center border-b border-border/10">
        <h1 className="font-headline text-4xl md:text-5xl font-black tracking-tighter text-primary/50 animate-pulse flex items-center justify-center gap-4">
          <Cable className="h-10 w-10 md:h-12 md:w-12" />
          NetCalcPro
        </h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            A subnet/IP calculator and learning tool designed to assist TJKT vocational students in mastering network concepts.
        </p>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 space-y-8">
            <Skeleton className="h-[250px] w-full rounded-lg" />
            <Skeleton className="h-[280px] w-full rounded-lg" />
            <Skeleton className="h-[150px] w-full rounded-lg" />
            <Skeleton className="h-[180px] w-full rounded-lg" />
          </div>
          <div className="lg:col-span-2">
            <Skeleton className="h-[400px] w-full rounded-lg" />
          </div>
        </div>
      </main>
    </div>
  )
}
