export function LoadingScreen({ message }: { message: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="rounded-3xl border border-white/60 bg-white/80 p-8 text-center shadow-xl backdrop-blur dark:border-white/10 dark:bg-ink-900/80">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-coral-500/20 border-t-coral-600" />
        <p className="text-sm text-ink-700 dark:text-ink-200">{message}</p>
      </div>
    </div>
  )
}
