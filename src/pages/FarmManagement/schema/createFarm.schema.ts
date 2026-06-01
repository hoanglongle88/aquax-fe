import * as yup from "yup";
import type { CreateFarmFormValues } from "@app/core/interfaces";

export const FARM_CODE_PATTERN = /^[A-Z0-9_-]{2,32}$/;
export const FARM_OWNER_PHONE_PATTERN = /^[0-9+\-\s()]{8,20}$/;

export const farmRegionOptions = [
  "Đồng bằng sông Cửu Long",
  "Miền Trung",
  "Miền Bắc",
  "Miền Đông Nam Bộ",
  "Tây Nguyên",
];

export const createFarmSchema: yup.ObjectSchema<CreateFarmFormValues> = yup
  .object({
    name: yup
      .string()
      .trim()
      .min(1, "Vui lòng nhập tên farm.")
      .max(150, "Tên farm tối đa 150 ký tự.")
      .required("Vui lòng nhập tên farm."),
    code: yup
      .string()
      .trim()
      .uppercase()
      .matches(FARM_CODE_PATTERN, "Mã farm gồm 2-32 ký tự A-Z, 0-9, _ hoặc -.")
      .required("Vui lòng nhập mã farm."),
    isActive: yup.boolean().required(),
    region: yup
      .string()
      .trim()
      .min(1, "Vui lòng chọn khu vực.")
      .required("Vui lòng chọn khu vực."),
    areaSize: yup
      .number()
      .typeError("Diện tích phải là số.")
      .positive("Diện tích phải là số dương.")
      .nullable()
      .required("Vui lòng nhập diện tích."),
    location: yup
      .string()
      .trim()
      .min(1, "Vui lòng nhập địa chỉ.")
      .max(255, "Địa chỉ tối đa 255 ký tự.")
      .required("Vui lòng nhập địa chỉ."),
    ownerId: yup
      .string()
      .trim()
      .min(1, "Vui lòng chọn chủ hộ.")
      .required("Vui lòng chọn chủ hộ."),
    ownerName: yup.string().trim().defined(),
    ownerPhone: yup
      .string()
      .trim()
      .default("")
      .matches(FARM_OWNER_PHONE_PATTERN, {
        message: "Số điện thoại không hợp lệ.",
        excludeEmptyString: true,
      })
      .defined(),
    ownerEmail: yup.string().trim().email("Email không hợp lệ.").defined(),
    description: yup
      .string()
      .trim()
      .max(500, "Ghi chú tối đa 500 ký tự.")
      .defined(),
  })
  .required();
