import Header from '@/app/components/header';
import NetworkCalculator from '@/app/components/network-calculator';
import LearningTool from '@/app/components/learning-tool';
import BinaryDecimalConverter from './components/binary-decimal-converter';

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 space-y-8">
            <NetworkCalculator />
            <BinaryDecimalConverter />
          </div>
          <div className="lg:col-span-2">
            <LearningTool />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} NetCalcPro. All rights reserved.</p>
      </footer>
    </div>
  );
}
