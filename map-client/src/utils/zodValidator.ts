import { z } from "zod";
import { EUnitSpec } from "../interfaces/IData";

const CoordinatesSchema = z.object({
  longitude: z.number(),
  latitude: z.number(),
});

const UnitSpecSchema = z.enum([
  EUnitSpec.MINISTRY_OF_DEFENSE,
  EUnitSpec.MATIONAL_GUARD,
  EUnitSpec.NATIONAL_SECURITY_COMMITTEE,
  EUnitSpec.MINISTRY_OF_EMERGENCY_SITUATIONS,
  EUnitSpec.EDUCATION,
  EUnitSpec.EMPTY,
]);

const UnitSchema = z.object({
  id: z.number(),
  name: z.string(),
  unitSpec: UnitSpecSchema,
  adress: z.string(),
  coordinates: CoordinatesSchema.nullable(),
});

const StatsSchema = z.object({
  id: z.number(),
  unitId: z.number(),
  year: z.number(),

  commander: z.string().nullable(),
  totalPersonnel: z.number().nullable(),
  traumNum: z.number().nullable(),
  deathsNum: z.number().nullable(),
  adminOffNum: z.number().nullable(),
  crimOffNum: z.number().nullable(),
  securityCamNum: z.number().nullable(),
  requiredCamNum: z.number().nullable(),
  psycholigistsNum: z.number().nullable(),
});

export const DataSchema = z.object({
  units: z.array(UnitSchema),
  stats: z.array(StatsSchema),
});

export type IData = z.infer<typeof DataSchema>;
export type IUnit = z.infer<typeof UnitSchema>;
export type IStat = z.infer<typeof StatsSchema>;
