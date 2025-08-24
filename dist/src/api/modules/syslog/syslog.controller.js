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
exports.SysLogController = void 0;
const common_1 = require("@nestjs/common");
const syslog_service_1 = require("./syslog.service");
const swagger_1 = require("@nestjs/swagger");
const http_exception_dto_1 = require("../../filters/http-exception.dto");
const syslog_dto_1 = require("./dto/syslog.dto");
let SysLogController = class SysLogController {
    constructor(sysLogService) {
        this.sysLogService = sysLogService;
    }
    async findAll() {
        return this.sysLogService.findAll();
    }
    findById(idLog) {
        return this.sysLogService.findById(idLog);
    }
    async updateById(id, update) {
        return this.sysLogService.updateById(id, update);
    }
    async createLog(solicitacao) {
        return this.sysLogService.createLog(solicitacao);
    }
    async deleteById(id) {
        return this.sysLogService.deleteById(id);
    }
};
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Retorna todos os Logs armazenados" }),
    (0, swagger_1.ApiResponse)({ status: 200, isArray: true }),
    (0, swagger_1.ApiResponse)({ status: 400, type: http_exception_dto_1.HttpExceptionDto }),
    (0, swagger_1.ApiResponse)({ status: 401, type: http_exception_dto_1.HttpExceptionDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SysLogController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Retorna Log por ID" }),
    (0, swagger_1.ApiResponse)({ status: 200, isArray: true }),
    (0, swagger_1.ApiResponse)({ status: 400, type: http_exception_dto_1.HttpExceptionDto }),
    (0, swagger_1.ApiResponse)({ status: 401, type: http_exception_dto_1.HttpExceptionDto }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SysLogController.prototype, "findById", null);
__decorate([
    (0, common_1.Put)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Atualiza dados por ID" }),
    (0, swagger_1.ApiBody)({
        description: "Campos que deseja atualizar no log",
        type: syslog_dto_1.SysLogDTO,
    }),
    (0, swagger_1.ApiResponse)({ status: 200, isArray: true, type: syslog_dto_1.SysLogDTO }),
    (0, swagger_1.ApiResponse)({ status: 400, type: http_exception_dto_1.HttpExceptionDto }),
    (0, swagger_1.ApiResponse)({ status: 401, type: http_exception_dto_1.HttpExceptionDto }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], SysLogController.prototype, "updateById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Inseri registros de LOG" }),
    (0, swagger_1.ApiResponse)({ status: 200, isArray: true, type: syslog_dto_1.SysLogDTO }),
    (0, swagger_1.ApiResponse)({ status: 400, type: http_exception_dto_1.HttpExceptionDto }),
    (0, swagger_1.ApiResponse)({ status: 401, type: http_exception_dto_1.HttpExceptionDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [syslog_dto_1.SysLogDTO]),
    __metadata("design:returntype", Promise)
], SysLogController.prototype, "createLog", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Apaga item da tabela de Log por ID" }),
    (0, swagger_1.ApiResponse)({ status: 200, isArray: true }),
    (0, swagger_1.ApiResponse)({ status: 400, type: http_exception_dto_1.HttpExceptionDto }),
    (0, swagger_1.ApiResponse)({ status: 401, type: http_exception_dto_1.HttpExceptionDto }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SysLogController.prototype, "deleteById", null);
SysLogController = __decorate([
    (0, swagger_1.ApiTags)("SYSLOG - POC de Armazenamento de LOG"),
    (0, common_1.Controller)("log"),
    __metadata("design:paramtypes", [syslog_service_1.SysLogService])
], SysLogController);
exports.SysLogController = SysLogController;
//# sourceMappingURL=syslog.controller.js.map