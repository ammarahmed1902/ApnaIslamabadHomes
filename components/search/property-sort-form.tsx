import type { PropertySearchParams } from "@/lib/search";

type PropertySortFormProps = {
  action: string;
  params: PropertySearchParams;
};

export function PropertySortForm({ action, params }: PropertySortFormProps) {
  return (
    <form action={action} method="get" className="flex items-end gap-2">
      {Object.entries(params).map(([name, value]) =>
        value && name !== "sort" && name !== "page" ? (
          <input key={name} type="hidden" name={name} value={value} />
        ) : null,
      )}
      <label className="block">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.1em] text-[#667085]">
          Sort by
        </span>
        <select
          name="sort"
          defaultValue={params.sort ?? "newest"}
          className="h-11 rounded-lg border border-[#D0D5DD] bg-white px-3 text-sm font-semibold text-[#344054] outline-none focus:border-[#0044A1] focus:ring-2 focus:ring-[#0044A1]/15"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="featured">Featured first</option>
        </select>
      </label>
      <button
        type="submit"
        className="h-11 rounded-lg bg-[#001B50] px-4 text-sm font-bold text-white transition hover:bg-[#0044A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
      >
        Apply
      </button>
    </form>
  );
}

