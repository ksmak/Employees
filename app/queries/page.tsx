import QueriesPanel from "@/app/ui/queries_panel/queries_panel"
import { fields } from "@/app/lib/config"
import { getQueries } from "../lib/actions"

export default async function QueriesPage() {

    const result = await getQueries()

    return (
        <QueriesPanel
            fields={fields}
            queries={result.queries || []}
        />
    )
}