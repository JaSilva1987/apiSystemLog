import { SysLogService } from "./syslog.service";
import { SysLog } from "../../../database/entities/syslog.entity";
export declare class SysLogController {
    private readonly sysLogService;
    constructor(sysLogService: SysLogService);
    createLog(message: string, level: string, metadata?: Record<string, any>): Promise<SysLog>;
    findAll(): Promise<SysLog[]>;
}
