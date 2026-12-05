import { Outlet, createFileRoute } from '@tanstack/react-router'

/** Layout only: the index and detail routes each render a full page. */
export const Route = createFileRoute('/models')({
  component: () => <Outlet />,
})
