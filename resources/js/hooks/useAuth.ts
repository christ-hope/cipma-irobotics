import { usePage } from '@inertiajs/react'
import type { User } from '@/types'

export function useAuth() {
    const { auth } = usePage().props
    const user = auth.user as User | null

    const hasRole = (role: string | string[]): boolean => {
        if (!user) return false
        const roles = Array.isArray(role) ? role : [role]
        return roles.some(r => user.roles.includes(r))
    }

    const can = (permission: string): boolean => {
        if (!user) return false
        if (user.roles.includes('super_admin')) return true
        return user.permissions.includes(permission)
    }

    const canAny = (permissions: string[]): boolean => {
        return permissions.some(p => can(p))
    }

    const canAll = (permissions: string[]): boolean => {
        return permissions.every(p => can(p))
    }

    return {
        user,
        hasRole,
        can,
        canAny,
        canAll,
        isAuthenticated: () => user !== null,
        isStudent: () => hasRole('student'),
        isAdmin: () => hasRole('super_admin'),
        isStaff: () => hasRole(['super_admin', 'responsable_academique', 'comptabilite', 'formateur', 'it']),
    }
}