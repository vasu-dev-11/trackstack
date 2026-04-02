export function SetupNotice() {
  return (
    <div className="rounded-3xl border border-amber-300 bg-amber-50/90 p-5 text-sm text-amber-950 shadow-sm dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
      <p className="font-semibold">Supabase environment variables are missing.</p>
      <p className="mt-2">
        Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to a local{' '}
        <code>.env</code> file, then run the SQL in <code>supabase/schema.sql</code>.
      </p>
    </div>
  )
}
