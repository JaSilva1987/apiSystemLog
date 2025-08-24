import { Model } from "mongoose";
import { SysLog } from "../../../database/entities/syslog.entity";
import { SysLogDTO } from "./dto/syslog.dto";
export declare class SysLogService {
    private sysLogModel;
    constructor(sysLogModel: Model<SysLog>);
    createLog(dto: SysLogDTO): Promise<SysLog>;
    findAll(): Promise<SysLog[]>;
    findById(id: string): Promise<SysLog>;
    updateById(id: string, update: Partial<SysLogDTO>): Promise<{
        success: boolean;
        message: string;
        data?: SysLog;
    }>;
    deleteById(id: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
