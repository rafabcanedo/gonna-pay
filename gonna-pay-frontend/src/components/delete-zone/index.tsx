import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import type { IDeleteZoneProps } from './interfaces'

export const DeleteZone = ({ title, description, children }: IDeleteZoneProps) => {
  return (
    <Card className="border-red-200">
      <CardHeader>
        <CardTitle className="text-center text-red-500">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-zinc-600">{description}</p>
      </CardContent>
      <CardFooter className="flex justify-end">
        {children}
      </CardFooter>
    </Card>
  )
}
