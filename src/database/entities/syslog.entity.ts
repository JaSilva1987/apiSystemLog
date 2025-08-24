import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type SysLogDocument = SysLog & Document;

@Schema({
  collection: "TB_LOG",
  timestamps: { createdAt: "DDTCRIACAO", updatedAt: false },
  versionKey: false,
})
export class SysLog {
  @Prop({ required: true })
  SHOSTNAME: string;

  @Prop({ required: true })
  SETAPA: string;

  @Prop({ required: true })
  SATIVIDADE: string;

  @Prop()
  SREQUEST?: string;

  @Prop()
  SRESPONSE?: string;

  @Prop({ required: true, enum: ["EXECUTADO", "EM_ANDAMENTO", "ERRO"] })
  SSTATUS: "EXECUTADO" | "EM_ANDAMENTO" | "ERRO";

  @Prop({ required: true })
  SNMUSERCRIACAO: string;

  // Novo campo opcional para erros
  @Prop({
    type: {
      TIPOERRO: { type: String, maxlength: 5 },
      SMESSAGE: { type: String },
      SIMAGE: { type: String, maxlength: 150 },
    },
    required: false,
  })
  ERRO?: {
    TIPOERRO?: string;
    SMESSAGE?: string;
    SIMAGE?: string;
  };
}

export const SysLogSchema = SchemaFactory.createForClass(SysLog);
