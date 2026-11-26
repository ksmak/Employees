import { columns } from "@/app/lib/config"


export function EmployeesSkeleton() {
    const colsWeight = columns.map(col => col.weight).join(" ")

    return (
        <div
            className="grid pr-2 font-medium text-xs"
            style={{ gridTemplateColumns: colsWeight }}
        >
            <div className="grid-span-full h-10"></div>
            {columns.map((col, index) => (
                <div
                    key={index}
                    className="bg-gray-300 px-1 border border-gray-300 overflow-hidden text-center text-ellipsis whitespace-nowrap"
                >
                    {col.title}
                </div>
            ))}
            {columns.map((col, index) => (
                <div
                    key={index}
                    className="border border-gray-300"
                >
                    <div className="bg-gray-200 m-3 rounded-sm h-96">

                    </div>
                </div>
            ))}
        </div>
    )
}