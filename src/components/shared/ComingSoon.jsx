
import { Construction } from 'lucide-react'
import PageHeader from './PageHeader'
import Card from '../ui/Card'

export default function ComingSoon({ title, description }) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
      />

      <Card className="flex min-h-72 flex-col items-center justify-center text-center">
        <div className="mb-4 rounded-2xl bg-brand-50 p-4 text-brand-700">
          <Construction size={30} />
        </div>

        <h2 className="text-lg font-semibold text-ink">
          {title}
        </h2>

        <p className="mt-2 max-w-sm text-sm text-muted">
          This section is being prepared.
          Its functionality will be implemented in a later development stage.
        </p>
      </Card>
    </>
  )
}
