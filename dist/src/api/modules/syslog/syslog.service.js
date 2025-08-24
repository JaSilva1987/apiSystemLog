"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SysLogService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const syslog_entity_1 = require("../../../database/entities/syslog.entity");
let SysLogService = class SysLogService {
    constructor(sysLogModel) {
        this.sysLogModel = sysLogModel;
    }
    async createLog(dto) {
        try {
            const logData = {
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
        }
        catch (error) {
            console.error("Erro ao criar log:", error.message || error);
            throw new Error("Falha ao criar log. Verifique os dados enviados.");
        }
    }
    async findAll() {
        return this.sysLogModel.find().exec();
    }
    async findById(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException("ID inválido");
        }
        const log = await this.sysLogModel.findById(id).exec();
        if (!log) {
            throw new common_1.NotFoundException(`Log com ID ${id} não encontrado`);
        }
        return log;
    }
    async updateById(id, update) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            return { success: false, message: "ID inválido" };
        }
        const updated = await this.sysLogModel
            .findByIdAndUpdate(id, Object.assign({}, update), { new: true })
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
    async deleteById(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            return { success: false, message: "ID inválido" };
        }
        const deleted = await this.sysLogModel.findByIdAndDelete(id).exec();
        if (!deleted) {
            return { success: false, message: `Log com ID ${id} não encontrado` };
        }
        return { success: true, message: `Log com ID ${id} deletado com sucesso` };
    }
};
SysLogService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(syslog_entity_1.SysLog.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], SysLogService);
exports.SysLogService = SysLogService;
//# sourceMappingURL=syslog.service.js.map