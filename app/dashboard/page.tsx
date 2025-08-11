export default function DashboardPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="text-white/75">This is a placeholder. Next steps: add auth, workspaces, and real data.</p>
      <ul className="list-disc pl-6 text-sm text-white/70">
        <li>Connect Postgres + Prisma</li>
        <li>Implement Auth (NextAuth/Clerk)</li>
        <li>Create Workspaces & Sites</li>
        <li>Wire PSI + Keyword API integrations</li>
      </ul>
    </section>
  )
}
