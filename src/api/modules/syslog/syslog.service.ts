import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { SysLog } from "../../../database/entities/syslog.entity";
import { SysLogDTO } from "./dto/syslog.dto";

@Injectable()
export class SysLogService {
  constructor(@InjectModel(SysLog.name) private sysLogModel: Model<SysLog>) {}

  async createLog(dto: SysLogDTO): Promise<SysLog> {
    try {
      const logData: any = {
        SHOSTNAME: dto.hostname,
        SETAPA: dto.etapa,
        SATIVIDADE: dto.atividade,
        SREQUEST: dto.request,
        SRESPONSE: dto.response,
        SSTATUS: dto.status,
        SNMUSERCRIACAO: dto.userCriacao,
      };

      if (dto.status === "ERRO" && dto.ERRO) {
        logData.ERRO = {
          TIPOERRO: dto.ERRO.TIPOERRO,
          SMESSAGE: dto.ERRO.SMESSAGE,
          SIMAGE: dto.ERRO.SIMAGE,
        };
      }

      const newLog = new this.sysLogModel(logData);
      return await newLog.save();
    } catch (error) {
      console.error("Erro ao criar log:", error.message || error);
      throw new Error("Falha ao criar log. Verifique os dados enviados.");
    }
  }

  async findAll(): Promise<SysLog[]> {
    return this.sysLogModel.find().exec();
  }

  async findById(id: string): Promise<SysLog> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException("ID inválido");
    }

    const log = await this.sysLogModel.findById(id).exec();
    if (!log) {
      throw new NotFoundException(`Log com ID ${id} não encontrado`);
    }
    return log;
  }

  async updateById(
    id: string,
    update: Partial<SysLogDTO>
  ): Promise<{ success: boolean; message: string; data?: SysLog }> {
    if (!Types.ObjectId.isValid(id)) {
      return { success: false, message: "ID inválido" };
    }

    const updated = await this.sysLogModel
      .findByIdAndUpdate(id, { ...update }, { new: true })
      .exec();

    if (!updated) {
      return { success: false, message: `Log com ID ${id} não encontrado` };
    }

    return {
      success: true,
      message: `Log com ID ${id} atualizado com sucesso`,
      data: updated,
    };
  }

  async deleteById(id: string): Promise<{ success: boolean; message: string }> {
    if (!Types.ObjectId.isValid(id)) {
      return { success: false, message: "ID inválido" };
    }

    const deleted = await this.sysLogModel.findByIdAndDelete(id).exec();

    if (!deleted) {
      return { success: false, message: `Log com ID ${id} não encontrado` };
    }

    return { success: true, message: `Log com ID ${id} deletado com sucesso` };
  }
}
