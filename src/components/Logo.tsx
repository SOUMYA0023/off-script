// Official Off Script mark (flat print version). Source files live in /brand-assets.
export default function Logo({ className = 'h-11' }: { className?: string }) {
  return <img src="/brand/print-2d.webp" alt="Off Script" className={`w-auto select-none ${className}`} draggable={false} />
}
