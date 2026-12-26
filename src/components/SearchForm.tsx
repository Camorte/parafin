import Form from 'next/form';

type Props = { id: string; label: string; query?: string };

export function SearchForm({ id, label, query }: Props) {
  return (
    <Form action="/sok" role="search" aria-label={label} className="flex">
      <label htmlFor={id} className="sr-only">
        Søk i artikler og fortellinger
      </label>
      <input
        id={id}
        name="q"
        type="search"
        key={query}
        defaultValue={query}
        placeholder="Søk"
        className="min-h-11 w-full min-w-0 border-2 border-r-0 border-ink px-3 text-base placeholder:text-mute lg:w-44"
      />
      <button
        type="submit"
        className="min-h-11 cursor-pointer border-2 border-ink bg-ink px-4 font-semibold text-white hover:bg-brass hover:text-ink"
      >
        Søk
      </button>
    </Form>
  );
}
