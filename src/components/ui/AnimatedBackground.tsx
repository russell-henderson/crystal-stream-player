const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background" />
      
      {/* Floating orbs */}
      <div className="orb-1 w-96 h-96 top-1/4 left-1/4" />
      <div className="orb-2 w-80 h-80 top-3/4 right-1/4" />
      <div className="orb-3 w-72 h-72 top-1/2 right-1/3" />
      
      {/* Additional smaller orbs for depth */}
      <div className="orb-1 w-48 h-48 top-1/6 right-1/6 opacity-20" />
      <div className="orb-2 w-32 h-32 bottom-1/4 left-1/6 opacity-15" />
      <div className="orb-3 w-24 h-24 top-2/3 left-2/3 opacity-10" />
    </div>
  );
};


export default AnimatedBackground;