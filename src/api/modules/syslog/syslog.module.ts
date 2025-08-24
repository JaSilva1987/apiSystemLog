import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { SysLog, SysLogSchema } from "../../../database/entities/syslog.entity";
import { SysLogService } from "./syslog.service";
import { SysLogController } from "./syslog.controller";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: SysLog.name, schema: SysLogSchema }]),
  ],
  controllers: [SysLogController],
  providers: [SysLogService],
  exports: [SysLogService],
})
export class SysLogModule {}
