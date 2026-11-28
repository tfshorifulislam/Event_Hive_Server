import type { Request, Response } from "express";
declare const user_registration: (req: Request, res: Response) => Promise<void>;
declare const user_login_into_application: (req: Request, res: Response) => Promise<void>;
export declare const auth_controller: {
    user_registration: typeof user_registration;
    user_login_into_application: typeof user_login_into_application;
};
export {};
//# sourceMappingURL=auth.controller.d.ts.map