export default function GlassCard({ children }) {
  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md">
      {children}
    </div>
  );
}
