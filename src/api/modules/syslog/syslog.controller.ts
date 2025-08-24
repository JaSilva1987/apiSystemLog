import { Controller, Get, Post, Body } from "@nestjs/common";
import { SysLogService } from "./syslog.service";
import { SysLog } from "../../../database/entities/syslog.entity";

@Controller("syslog")
export class SysLogController {
  constructor(private readonly sysLogService: SysLogService) {}

  @Post()
  async createLog(
    @Body("message") message: string,
    @Body("level") level: string,
    @Body("metadata") metadata?: Record<string, any>
  ): Promise<SysLog> {
    return this.sysLogService.createLog(message, level, metadata);
  }

  @Get()
  async findAll(): Promise<SysLog[]> {
    return this.sysLogService.findAll();
  }
}
