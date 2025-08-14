import { useState } from 'react';
// If you do not have the AnimatedBackground component, you need to create it or comment out the import and its usage to resolve the error.

// Option 1: Comment out if you don't have the component yet
// import AnimatedBackground from '@/components/ui/AnimatedBackground';

// Option 2: Create a simple placeholder component in src/components/ui/AnimatedBackground.tsx
// Example placeholder:
const AnimatedBackground = () => <div className="absolute inset-0 bg-gradient-to-br from-blue-200/60 to-purple-200/60 backdrop-blur-lg z-0" aria-hidden />;

export default AnimatedBackground;
import MusicPlayer from '@/components/ui/MusicPlayer';
import AIChat from '@/components/AIChat';

const Index = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold text-center mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Ethereal Player
          </h1>
          <p className="text-center text-xl text-muted-foreground">
            Immersive music experience with glassmorphism design
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pb-8">
        <MusicPlayer />
      </main>

      {/* AI Chat Component */}
      <AIChat isOpen={isChatOpen} onToggle={toggleChat} />
    </div>
  );
};

export default Index;
