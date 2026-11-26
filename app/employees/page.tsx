import EmployeesMain from "@/app/ui/employees_table/employees_main"
import { getEmployees } from "@/app/lib/actions";
import { columns } from "@/app/lib/config";
import { Suspense } from "react";
import { EmployeesSkeleton } from "@/app/ui/skeletons";

interface EmployeesPageProps {
    searchParams: Promise<{
        surname?: string;
        name?: string;
        middlename?: string;
        department?: string;
        management?: string;
        position?: string;
        page?: string;
        sort?: string;
        sortField: string;
    }>;
}

export default async function EmployeesPage({ searchParams }: EmployeesPageProps) {

    const {
        surname,
        name,
        middlename,
        department,
        management,
        position,
        page,
        sort,
        sortField
    } = await searchParams

    const currentPage = Number(page) || 1

    const data = await getEmployees({
        surname: surname || '',
        name: name || '',
        middlename: middlename || '',
        department: department || '',
        management: management || '',
        position: position || '',
        page: String(currentPage),
        sort: sort || '',
        sortField: sortField || '',
    })

    if (!data.error) {
        <p>{`Ошибка! ${data.error}`}</p>
    }

    return (
        <>
            <Suspense fallback={<EmployeesSkeleton />}>
                <EmployeesMain
                    columns={columns}
                    employees={data.employees || []}
                    currentPage={currentPage}
                    totalPages={data.totalPages || 1}
                    totals={data.totals || 0}
                />
            </Suspense>
        </>
    )
}