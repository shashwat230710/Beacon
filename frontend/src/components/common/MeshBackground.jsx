export default function MeshBackground() {
  return (
    <div className="mesh-bg" aria-hidden="true">
      {/* Floating brutalist background color spots */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full filter blur-[150px] opacity-[0.12] pointer-events-none"
        style={{
          background: 'var(--color-brutal-blue)',
          top: '-150px',
          right: '-100px',
        }}
      />
      <div
        className="absolute w-[800px] h-[800px] rounded-full filter blur-[180px] opacity-[0.08] pointer-events-none"
        style={{
          background: 'var(--color-brutal-red)',
          bottom: '-300px',
          left: '-200px',
        }}
      />
    </div>
  )
}
