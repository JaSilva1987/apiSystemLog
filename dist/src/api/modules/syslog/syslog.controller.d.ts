import { SysLogService } from "./syslog.service";
import { SysLogDTO } from "./dto/syslog.dto";
import { SysLog } from "src/database/entities/syslog.entity";
export declare class SysLogController {
    private readonly sysLogService;
    constructor(sysLogService: SysLogService);
    findAll(): Promise<SysLog[]>;
    findById(idLog: string): Promise<SysLog | null>;
    updateById(id: string, update: Partial<SysLogDTO>): Promise<{
        success: boolean;
        message: string;
        data?: SysLog;
    }>;
    createLog(solicitacao: SysLogDTO): Promise<SysLog>;
    deleteById(id: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
