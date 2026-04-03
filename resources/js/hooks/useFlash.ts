import { usePage } from '@inertiajs/react'
import type { Flash } from '@/types'

export function useFlash() {
    const { flash } = usePage().props
    return flash as Flash
}