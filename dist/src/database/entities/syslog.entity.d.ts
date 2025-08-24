/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
import { Document } from "mongoose";
export type SysLogDocument = SysLog & Document;
export declare class SysLog {
    SHOSTNAME: string;
    SETAPA: string;
    SATIVIDADE: string;
    SREQUEST?: string;
    SRESPONSE?: string;
    SSTATUS: "EXECUTADO" | "EM_ANDAMENTO" | "ERRO";
    SNMUSERCRIACAO: string;
    ERRO?: {
        TIPOERRO?: string;
        SMESSAGE?: string;
        SIMAGE?: string;
    };
}
export declare const SysLogSchema: import("mongoose").Schema<SysLog, import("mongoose").Model<SysLog, any, any, any, Document<unknown, any, SysLog> & SysLog & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SysLog, Document<unknown, {}, import("mongoose").FlatRecord<SysLog>> & import("mongoose").FlatRecord<SysLog> & {
    _id: import("mongoose").Types.ObjectId;
}>;
