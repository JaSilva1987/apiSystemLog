import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { SysLog } from "../../../database/entities/syslog.entity";

@Injectable()
export class SysLogService {
  constructor(@InjectModel(SysLog.name) private sysLogModel: Model<SysLog>) {}

  async createLog(
    message: string,
    level: string,
    metadata?: Record<string, any>
  ): Promise<SysLog> {
    const newLog = new this.sysLogModel({ message, level, metadata });
    return newLog.save();
  }

  async findAll(): Promise<SysLog[]> {
    return this.sysLogModel.find().exec();
  }
}
