import { Cable } from 'lucide-react';

const Header = () => {
  return (
    <header className="py-8 px-4 text-center border-b border-border/10">
      <h1 className="font-headline text-4xl md:text-5xl font-black tracking-tighter text-primary flex items-center justify-center gap-4">
        <Cable className="h-10 w-10 md:h-12 md:w-12" />
        NetCalcPro
      </h1>
      <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
        A subnet/IP calculator and learning tool designed to assist TJKT vocational students in mastering network concepts.
      </p>
    </header>
  );
};

export default Header;
