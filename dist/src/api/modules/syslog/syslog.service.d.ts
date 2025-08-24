import { Model } from "mongoose";
import { SysLog } from "../../../database/entities/syslog.entity";
export declare class SysLogService {
    private sysLogModel;
    constructor(sysLogModel: Model<SysLog>);
    createLog(message: string, level: string, metadata?: Record<string, any>): Promise<SysLog>;
    findAll(): Promise<SysLog[]>;
}
