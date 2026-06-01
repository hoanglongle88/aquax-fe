import * as yup from "yup";
import type {
  CreatePondDto,
  FarmingType,
  PondStatus,
} from "@app/core/interfaces/pond.interface";

export const POND_CODE_PATTERN = /^[A-Z0-9_-]{1,32}$/;
const farmingTypes: FarmingType[] = [
  "EXTENSIVE",
  "SEMI_INTENSIVE",
  "INTENSIVE",
  "SUPER_INTENSIVE",
  "BIODIVERSITY",
  "OTHER",
];
const pondStatuses: PondStatus[] = [
  "ACTIVE",
  "INACTIVE",
  "MAINTENANCE",
  "HARVESTING",
  "EMPTY",
];

export const createPondSchema: yup.ObjectSchema<CreatePondDto> = yup
  .object({
    name: yup
      .string()
      .trim()
      .min(1, "Vui lòng nhập tên pond.")
      .max(150, "Tên pond tối đa 150 ký tự.")
      .required("Vui lòng nhập tên pond."),
    code: yup
      .string()
      .trim()
      .uppercase()
      .matches(POND_CODE_PATTERN, "Mã pond gồm 1-32 ký tự A-Z, 0-9, _ hoặc -.")
      .required("Vui lòng nhập mã pond."),
    description: yup
      .string()
      .trim()
      .max(500, "Mô tả tối đa 500 ký tự.")
      .nullable()
      .default(null),
    size: yup
      .number()
      .typeError("Diện tích phải là số.")
      .positive("Diện tích phải là số dương.")
      .nullable()
      .required("Vui lòng nhập diện tích."),
    depth: yup
      .number()
      .typeError("Độ sâu phải là số.")
      .positive("Độ sâu phải là số dương.")
      .nullable()
      .default(null),
    capacity: yup
      .number()
      .typeError("Sức chứa phải là số.")
      .positive("Sức chứa phải là số dương.")
      .nullable()
      .default(null),
    farmingType: yup
      .mixed<FarmingType>()
      .oneOf(farmingTypes)
      .nullable()
      .default(null),
    status: yup
      .mixed<PondStatus>()
      .oneOf(pondStatuses)
      .nullable()
      .default(null),
    farmId: yup
      .string()
      .trim()
      .min(1, "Vui lòng chọn farm.")
      .required("Vui lòng chọn farm."),
  })
  .required();
