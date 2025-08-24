"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SysLogModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const syslog_entity_1 = require("../../../database/entities/syslog.entity");
const syslog_service_1 = require("./syslog.service");
const syslog_controller_1 = require("./syslog.controller");
let SysLogModule = class SysLogModule {
};
SysLogModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: syslog_entity_1.SysLog.name, schema: syslog_entity_1.SysLogSchema }]),
        ],
        controllers: [syslog_controller_1.SysLogController],
        providers: [syslog_service_1.SysLogService],
        exports: [syslog_service_1.SysLogService],
    })
], SysLogModule);
exports.SysLogModule = SysLogModule;
//# sourceMappingURL=syslog.module.js.map