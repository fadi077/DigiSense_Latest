export default function GlobalReachSkeleton() {
  return (
    <section
      className="relative py-24 bg-gradient-to-b from-white via-gray-50 to-white"
      aria-hidden="true"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse">
        <div className="h-10 w-48 bg-gray-200 rounded-full mx-auto mb-6" />
        <div className="h-12 w-2/3 max-w-xl bg-gray-200 rounded-lg mx-auto mb-4" />
        <div className="h-6 w-full max-w-2xl bg-gray-100 rounded mx-auto mb-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 h-[360px] bg-gray-100 rounded-2xl" />
          <div className="lg:col-span-5 h-[360px] bg-gray-100 rounded-2xl" />
        </div>
      </div>
    </section>
  );
}
