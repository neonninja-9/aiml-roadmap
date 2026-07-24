import { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

export const metadata: Metadata = {
  title: "About the Developer | Chronicle",
  description: "Learn more about the developer behind Chronicle Journal.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col max-w-2xl mx-auto gap-8 animate-page-in mt-4 md:mt-8">
      <header className="flex flex-col gap-2 px-2">
        <h1 className="text-headline-lg font-display text-primary">About the Maker</h1>
        <p className="text-label-mono text-on-surface-variant flex items-center gap-2">
          <span>Crafted with affection</span>
          <MaterialIcon icon="favorite" filled className="text-stamp-red text-sm" />
        </p>
      </header>

      <Card withWashiTape className="p-8 md:p-12 rotate-1" categoryColor="accent-rust">
        <div className="flex flex-col gap-8">
          {/* Header section of the card */}
          <div className="flex items-center gap-5 border-b border-outline-variant/30 pb-8">
             <div className="w-16 h-16 md:w-20 md:h-20 bg-paper-aged rounded-full flex items-center justify-center text-primary shrink-0 border border-outline-variant shadow-sm rotate-2">
               <MaterialIcon icon="face" size="xl" />
             </div>
             <div>
               <h2 className="text-headline-md font-display text-primary">Gourav Sharma</h2>
               <p className="text-body-md text-on-surface-variant mt-2 font-mono-label">
                 CS Undergrad & Backend Developer
               </p>
             </div>
          </div>

          {/* Content section */}
          <div className="space-y-6">
            <p className="text-body-lg text-ink-900 leading-relaxed">
              Hi, I'm <span className="font-bold">Gourav</span>! I'm passionate about building real-world projects and shaping digital futures. 
              I specialize in <span className="font-bold text-accent-rust">C++</span>, <span className="font-bold text-accent-teal">Python</span>, and <span className="font-bold text-accent-mustard">JavaScript</span>.
            </p>
            
            <p className="text-body-lg text-ink-900 leading-relaxed">
              This app is a reflection of my love for well-crafted software—a space that feels like a real paper journal, yet lives in the digital world. I hope it helps you track your goals and milestones effectively!
            </p>
          </div>

          {/* Footer section */}
          <div className="mt-4 pt-8 border-t border-outline-variant/30 flex flex-col sm:flex-row justify-between items-center gap-8">
            <a 
              href="https://gouravdev-zeta.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-primary text-paper-50 rounded-lg hover:opacity-90 transition-all hover:-rotate-2 group card-shadow"
            >
              <span className="font-bold text-body-md">Visit My Portfolio</span>
              <MaterialIcon icon="arrow_forward" size="sm" className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="font-hand text-handwritten text-accent-rust text-4xl transform -rotate-6">
              ~ Gourav
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
