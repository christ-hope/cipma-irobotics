export const APP_NAME = 'Cipma iRobotics'

export const PAGINATION_PER_PAGE = 20

export const DATE_FORMAT = 'dd/MM/yyyy'
export const DATETIME_FORMAT = 'dd/MM/yyyy HH:mm'

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const ALLOWED_DOCUMENT_TYPES = ['application/pdf', ...ALLOWED_IMAGE_TYPES]

export const MAX_FILE_SIZE = 5 * 1024 * 1024

export const CURRENCY = 'XOF'
export const LOCALE = 'fr-FR'

export const ROUTES = {
    HOME: 'home',
    LOGIN: 'login',
    DASHBOARD: 'dashboard',
    PORTAL_DASHBOARD: 'portal.dashboard',
    ADMIN_DASHBOARD: 'admin.dashboard',
} as const
