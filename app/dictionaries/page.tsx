import DictionaryMain from "@/app/ui/dictionaries/dictionary_main"
import { getDictionary } from "@/app/lib/actions"

export default async function DictionariesPage({
    searchParams,
}: { searchParams: Promise<{ dict: string }> }) {

    const { dict } = await searchParams
    let result

    if (dict) {
        result = await getDictionary(dict)

        if (result.error) {
            return <div>Ошибка! {result.error}</div>
        }
    }

    return (
        <DictionaryMain
            dict={dict || ''}
            data={result?.dictionary || []}
        />
    )
}