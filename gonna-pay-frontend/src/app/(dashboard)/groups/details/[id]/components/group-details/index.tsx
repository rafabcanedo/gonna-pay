'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useGroupQuery } from '@/hooks/queries/use-group-query'
import { useDeleteGroup, useRemoveMember } from '@/hooks/mutations/use-group-mutations'
import { BadgeType } from '@/utils/badge-types'
import { getInitials } from '@/utils/get-initials'
import { AddMember } from '../add-member'
import { EditGroup } from '../edit-group'
import { GroupCosts } from '../group-costs'
import { DeleteZone } from '@/components/delete-zone'
import { Button } from '@/components/ui/button'
import { ChevronLeft, Loader2, Pencil, X } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import type { IGroupDetailProps } from './types'

export const GroupDetails = ({ groupId }: IGroupDetailProps) => {
  const router = useRouter()
  const { data: group } = useGroupQuery(groupId)
  const { mutateAsync: deleteGroup, isPending } = useDeleteGroup()
  const { mutateAsync: removeMember } = useRemoveMember()
  const [removingMemberId, setRemovingMemberId] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  if (!group) return null

  const handleBack = () => router.push('/groups')

  const handleDelete = async () => {
    await deleteGroup(groupId)
    handleBack()
  }

  const handleRemoveMember = async (contactId: string) => {
    setRemovingMemberId(contactId)
    await removeMember({ groupId, contactId })
    setRemovingMemberId(null)
  }

  return (
    <div className="flex flex-col gap-6 px-8 w-full">
      <div>
        <ChevronLeft className='w-8 h-8 text-stone-300 cursor-pointer' onClick={handleBack} />
      </div>
      <header className="flex flex-row items-center gap-3 h-12 mt-4">
        <h1 className="font-montserrat text-xl text-zinc-700 font-semibold">{group.name}</h1>
        <BadgeType type={group.category} />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="p-1 rounded-sm hover:bg-zinc-100 text-zinc-400 hover:text-zinc-600 transition-colors"
        >
          <Pencil className="w-4 h-4" />
        </button>
      </header>

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-100">
          <span className="font-poppins text-sm font-medium text-zinc-700">Members</span>
          <AddMember groupId={groupId} currentMembers={group.members} />
        </div>
        <div className="divide-y divide-zinc-100">
          {(group.members ?? []).map((member) => {
            const isRemoving = removingMemberId === member.id

            return (
              <div key={member.id} className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-100 border border-zinc-300 text-zinc-600 font-poppins text-xs font-medium select-none">
                    {getInitials(member.name)}
                  </div>
                  <span className="font-poppins text-sm text-zinc-700">{member.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveMember(member.id)}
                  disabled={!!removingMemberId}
                  className="p-1 rounded-sm text-zinc-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                >
                  {isRemoving
                    ? <Loader2 className="w-4 h-4 animate-spin" />
                    : <X className="w-4 h-4" />
                  }
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <GroupCosts groupId={groupId} />

      <DeleteZone
        title="Delete Group"
        description="Deleting this group is permanent. All group data will be permanently removed."
      >
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" className="w-40 text-red-400 border-red-200 hover:bg-red-50 hover:text-red-500">
              Delete Group
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to delete this group?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. All group data will be permanently removed.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-red-600 hover:bg-red-700"
                disabled={isPending}
                onClick={handleDelete}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DeleteZone>

      <EditGroup group={group} open={open} onOpenChange={setOpen} />
    </div>
  )
}
