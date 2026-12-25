import { createFileRoute } from '@tanstack/react-router'
import { BlankPage } from '@/features/blank'

export const Route = createFileRoute('/_authenticated/blank/')({
  component: BlankPage,
})
