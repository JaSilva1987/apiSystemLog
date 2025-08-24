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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SysLogSchema = exports.SysLog = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let SysLog = class SysLog {
};
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], SysLog.prototype, "SHOSTNAME", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], SysLog.prototype, "SETAPA", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], SysLog.prototype, "SATIVIDADE", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], SysLog.prototype, "SREQUEST", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], SysLog.prototype, "SRESPONSE", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ["EXECUTADO", "EM_ANDAMENTO", "ERRO"] }),
    __metadata("design:type", String)
], SysLog.prototype, "SSTATUS", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], SysLog.prototype, "SNMUSERCRIACAO", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: {
            TIPOERRO: { type: String, maxlength: 5 },
            SMESSAGE: { type: String },
            SIMAGE: { type: String, maxlength: 150 },
        },
        required: false,
    }),
    __metadata("design:type", Object)
], SysLog.prototype, "ERRO", void 0);
SysLog = __decorate([
    (0, mongoose_1.Schema)({
        collection: "TB_LOG",
        timestamps: { createdAt: "DDTCRIACAO", updatedAt: false },
        versionKey: false,
    })
], SysLog);
exports.SysLog = SysLog;
exports.SysLogSchema = mongoose_1.SchemaFactory.createForClass(SysLog);
//# sourceMappingURL=syslog.entity.js.map