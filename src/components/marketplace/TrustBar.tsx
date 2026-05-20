export default function TrustBar() {
  const items = [
    '✓ AJK Verified Sellers',
    '✓ Local Delivery',
    '✓ WhatsApp Contact',
    '✓ Secure Payments',
    '✓ AJK Support Team',
  ]

  return (
    <div className="bg-[#0d140d] border-y border-white/[0.05] py-3">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center gap-6 overflow-x-auto no-scrollbar">
          {items.map((item) => (
            <span key={item} className="shrink-0 text-[#9aaa9a] text-sm font-body">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
