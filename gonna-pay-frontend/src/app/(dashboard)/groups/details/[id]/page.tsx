import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import { GroupService, ContactService, CostService } from '@/services'
import { GroupDetails } from './components/group-details'

export default async function GroupDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const queryClient = new QueryClient()

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ['groups', id],
      queryFn: () => GroupService.getById(id),
    }),
    queryClient.prefetchQuery({
      queryKey: ['contacts'],
      queryFn: () => ContactService.getAll(),
    }),
    queryClient.prefetchQuery({
      queryKey: ['costs', { page: 1, limit: 5, groupId: id }],
      queryFn: () => CostService.getAll(new URLSearchParams({ page: '1', limit: '5', groupId: id })),
    }),
  ])

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <GroupDetails groupId={id} />
    </HydrationBoundary>
  )
}
