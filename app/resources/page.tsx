import { getResources } from '@/lib/data'
import ResourceCard from './resource-card'
import { notFound } from 'next/navigation'
import TypeFilter from './type-filter'

export const metdata = {
    title: 'Resources',
}

export default async function ResourcesPage(

props: PageProps<'/resources'>,

) {

const { type } = await props.searchParams

// Unknown types never reach the database: 404​

if (type !== undefined && type !== 'room'

&& type !== 'equipment' && type !== 'sport') {

notFound()

}

const resources = await getResources(type) 
    return(
        <section className="space-y-6">

<h1 className="text-3xl font-bold">Resources</h1>

<TypeFilter current={type} />

{resources.length === 0 ? (

<p>No resources of this type yet.</p>

) : (

<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

{resources.map((r) => (

<li key={r.id}>

<ResourceCard resource={r} />

</li>

))}

</ul>

)}

</section>
    )
    }
