'use client'

import Link from 'next/link'
import { useCostsQuery } from '@/hooks/queries/use-cost-query'
import { ApiLoading } from '@/components/loading/api-loading'
import { BadgeType } from '@/utils/badge-types'
import type { IGroupCostsProps } from './interfaces'

export const GroupCosts = ({ groupId }: IGroupCostsProps) => {
  const { data, isLoading } = useCostsQuery(1, 5, { groupId })
  const costs = data?.data ?? []
  const total = data?.total ?? 0

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-100">
        <span className="font-poppins text-sm font-medium text-zinc-700">
          Costs
          {total > 0 && (
            <span className="ml-2 text-xs text-zinc-400">{total} total</span>
          )}
        </span>
        {total > 5 && (
          <Link
            href="/costs"
            className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            See all
          </Link>
        )}
      </div>

      {isLoading ? (
        <ApiLoading type="card" rows={3} />
      ) : costs.length === 0 ? (
        <p className="px-5 py-6 text-center text-sm text-zinc-400">
          No costs for this group yet.
        </p>
      ) : (
        <div className="divide-y divide-zinc-100">
          {costs.map((cost) => (
            <div key={cost.id} className="flex items-center justify-between px-5 py-3">
              <div className="flex flex-col gap-0.5">
                <span className="font-poppins text-sm font-medium text-zinc-800">
                  {cost.costName}
                </span>
                <span className="text-xs text-zinc-400">
                  {cost.splitCount} {cost.splitCount === 1 ? 'split' : 'splits'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <BadgeType type={cost.category} />
                <span className="font-poppins text-sm font-medium text-zinc-700">
                  {cost.totalValue.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
