import type { i_login, i_user } from "./auth.interface";
declare const user_registration: (payload: i_user) => Promise<any>;
declare const user_login_into_application: (payload: i_login) => Promise<{
    token: string;
    user: {
        id: any;
        name: any;
        email: any;
        role: any;
    };
}>;
export declare const auth_service: {
    user_registration: typeof user_registration;
    user_login_into_application: typeof user_login_into_application;
};
export {};
//# sourceMappingURL=auth.service.d.ts.map