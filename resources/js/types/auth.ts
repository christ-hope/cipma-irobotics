export type User = {
    id: string;
    name: string;
    first_name: string;
    last_name: string;
    email: string;
    avatar?: string;
    phone?: string;
    is_active: boolean;
    must_change_password: boolean;
    roles: string[];
    permissions: string[];
    student_id?: string;
    student_number?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};


export type Auth = {
    user: User;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};
