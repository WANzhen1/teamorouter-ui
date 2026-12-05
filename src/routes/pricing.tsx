import { createFileRoute, redirect } from '@tanstack/react-router'

/** The live site 308s `/pricing` to `/models`, so the replica does the same. */
export const Route = createFileRoute('/pricing')({
  beforeLoad: () => {
    throw redirect({ to: '/models', replace: true })
  },
  component: () => null,
})
