import Link from 'next/link'

const types = [undefined, 'room', 'equipment', 'sport']

type Props = { current?: string }

export default function TypeFilter({ current }: Props) {

return (

<nav aria-label="Filter by type" className="flex gap-3">

{types.map((type) => (

<Link key={type ?? 'all'}

href={type ? `/resources?type=${type}` : '/resources'}

aria-current={type === current ? 'page' : undefined}

className="hover:underline aria-[current=page]:font-bold">

{type ?? 'all'}

</Link>

))}

</nav>

)

}