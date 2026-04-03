import { router } from '@inertiajs/react'
import { useState, useCallback } from 'react'

interface PaginationLinks {
    url: string | null
    label: string
    active: boolean
}

interface PaginatedData<T> {
    data: T[]
    current_page: number
    last_page: number
    per_page: number
    total: number
    links: PaginationLinks[]
}

interface TableFilters {
    search?: string
    status?: string
    [key: string]: any
}

export function useTable<T>(initialData: PaginatedData<T>, route: string) {
    const [filters, setFilters] = useState<TableFilters>({})
    const [processing, setProcessing] = useState(false)

    const applyFilters = useCallback((newFilters: TableFilters) => {
        setFilters(newFilters)
        setProcessing(true)

        router.get(route,
            { ...newFilters },
            {
                preserveState: true,
                preserveScroll: true,
                onFinish: () => setProcessing(false),
            }
        )
    }, [route])

    const goToPage = useCallback((page: number) => {
        setProcessing(true)

        router.get(route,
            { ...filters, page },
            {
                preserveState: true,
                preserveScroll: true,
                onFinish: () => setProcessing(false),
            }
        )
    }, [route, filters])

    const reset = useCallback(() => {
        setFilters({})
        setProcessing(true)

        router.get(route, {}, {
            preserveState: false,
            onFinish: () => setProcessing(false),
        })
    }, [route])

    return {
        data: initialData.data,
        pagination: {
            current_page: initialData.current_page,
            last_page: initialData.last_page,
            per_page: initialData.per_page,
            total: initialData.total,
            links: initialData.links,
        },
        filters,
        processing,
        applyFilters,
        goToPage,
        reset,
    }
}
