export default function Page() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">SEO for Everyone</h1>
      <p className="text-white/80 max-w-2xl">
        SEOGIANT helps individuals, businesses, and agencies research keywords, audit sites, track rankings,
        and generate content briefs — all in one place.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Keyword Research" desc="Save lists, volumes, and difficulty via provider APIs." />
        <Card title="Site Audits" desc="On-page checks plus Core Web Vitals via PageSpeed Insights." />
        <Card title="Rank Tracking" desc="Schedule pulls, visualize trends, and export reports." />
      </div>
    </section>
  )
}

function Card({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="rounded-2xl p-4 border border-white/10">
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-white/70">{desc}</p>
    </div>
  )
}
