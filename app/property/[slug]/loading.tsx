export default function LoadingProperty() {
  return (
    <main className="min-h-screen animate-pulse bg-[#F7F9FC]" aria-busy="true" aria-label="Loading property">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="h-4 w-72 rounded bg-[#E4E7EC]" />
        <div className="mt-6 h-[460px] rounded-2xl bg-[#EAF2FF]" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-5">
            <div className="h-10 w-4/5 rounded bg-[#E4E7EC]" />
            <div className="h-5 w-2/5 rounded bg-[#E4E7EC]" />
            <div className="h-10 w-1/3 rounded bg-[#D7E2F2]" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-28 rounded-xl bg-white" />
              ))}
            </div>
          </div>
          <div className="hidden h-96 rounded-2xl bg-white lg:block" />
        </div>
      </div>
    </main>
  );
}

