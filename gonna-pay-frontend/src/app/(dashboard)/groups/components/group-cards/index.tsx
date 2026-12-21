"use client";

import { FC } from "react";
import Link from "next/link";
import { BadgeType } from "@/utils/badge-types";
import { getInitials } from '@/utils/get-initials'
import { IPropsGroupCards } from './interfaces'
import { AVATAR_LIMIT } from "./constants";

export const GroupCards: FC<IPropsGroupCards> = ({ group }) => {
  const members = group.members ?? []
  const visible = members.slice(0, AVATAR_LIMIT)
  const overflow = members.length - AVATAR_LIMIT

  return (
    <Link href={`/groups/details/${group.id}?name=${encodeURIComponent(group.name)}`}>
      <div className="w-full shadow rounded-xl px-5 py-4 flex flex-col gap-4 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex flex-row items-center justify-between">
          <span className="font-poppins font-semibold text-lg text-zinc-700">
            {group.name}
          </span>
          <BadgeType type={group.category} />
        </div>
        <div className="flex items-center">
          {visible.map((member, index) => (
            <div
              key={member.id}
              title={member.name}
              className={`flex items-center justify-center w-8 h-8 rounded-full bg-zinc-100 border-2 border-white text-zinc-600 font-poppins text-xs font-medium select-none${index > 0 ? ' -ml-2' : ''}`}
            >
              {getInitials(member.name)}
            </div>
          ))}
          {overflow > 0 && (
            <span className="-ml-2 flex items-center justify-center w-8 h-8 rounded-full bg-zinc-200 border-2 border-white text-zinc-500 font-poppins text-xs font-medium">
              +{overflow}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};
