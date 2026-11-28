import type { JwtPayload } from "jsonwebtoken";
import type { IEvent, IUpdateEvent } from "./event.interface";
declare const create_event: (payload: IEvent, user: JwtPayload) => Promise<any>;
declare const get_all_events: (search?: string) => Promise<any[]>;
declare const get_single_event: (id: string) => Promise<any>;
declare const update_event: (id: string, payload: IUpdateEvent, user: JwtPayload) => Promise<any>;
declare const delete_event: (id: string, user: JwtPayload) => Promise<null>;
export declare const event_service: {
    create_event: typeof create_event;
    get_all_events: typeof get_all_events;
    get_single_event: typeof get_single_event;
    update_event: typeof update_event;
    delete_event: typeof delete_event;
};
export {};
//# sourceMappingURL=event.service.d.ts.map