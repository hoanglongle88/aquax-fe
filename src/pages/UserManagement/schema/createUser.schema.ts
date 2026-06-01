import * as yup from "yup";
import {
  AUTH_PERMISSION,
  AUTH_ROLE,
  type AuthPermission,
  type AuthRole,
  type CreateUserFormValues,
  type EditUserFormValues,
} from "@app/core/interfaces";

const authRoles = Object.values(AUTH_ROLE) as AuthRole[];
const authPermissions = Object.values(AUTH_PERMISSION) as AuthPermission[];

export const CREATE_USER_PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,128}$/;

export const CREATE_USER_PHONE_PATTERN = /^[0-9+\-\s()]{8,20}$/;

export const createUserSchema: yup.ObjectSchema<CreateUserFormValues> = yup
  .object({
    email: yup
      .string()
      .trim()
      .email("Email không hợp lệ.")
      .max(255, "Email tối đa 255 ký tự.")
      .required("Vui lòng nhập email."),
    fullName: yup
      .string()
      .trim()
      .min(1, "Vui lòng nhập họ và tên.")
      .max(150, "Họ và tên tối đa 150 ký tự.")
      .required("Vui lòng nhập họ và tên."),
    phone: yup
      .string()
      .trim()
      .default("")
      .matches(CREATE_USER_PHONE_PATTERN, {
        message: "Số điện thoại không hợp lệ.",
        excludeEmptyString: true,
      })
      .max(20, "Số điện thoại tối đa 20 ký tự.")
      .defined(),
    isActive: yup.boolean().required(),
    role: yup
      .mixed<AuthRole>()
      .oneOf(authRoles, "Vai trò không hợp lệ.")
      .required(),
    permissions: yup
      .array()
      .of(
        yup
          .mixed<AuthPermission>()
          .oneOf(authPermissions, "Quyền thao tác không hợp lệ.")
          .required(),
      )
      .required(),
    farmIds: yup.array().of(yup.string().required()).required(),
    pondIds: yup.array().of(yup.string().required()).required(),
    password: yup
      .string()
      .min(8, "Mật khẩu tối thiểu 8 ký tự.")
      .max(128, "Mật khẩu tối đa 128 ký tự.")
      .matches(
        CREATE_USER_PASSWORD_PATTERN,
        "Mật khẩu cần có chữ hoa, chữ thường, số và ký tự @$!%*?&.",
      )
      .required("Vui lòng nhập mật khẩu."),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password")], "Mật khẩu xác nhận chưa khớp.")
      .required("Vui lòng xác nhận mật khẩu."),
  })
  .required();

export const editUserSchema: yup.ObjectSchema<EditUserFormValues> = yup
  .object({
    email: yup
      .string()
      .trim()
      .email("Email không hợp lệ.")
      .max(255, "Email tối đa 255 ký tự.")
      .required("Email không hợp lệ."),
    fullName: yup
      .string()
      .trim()
      .min(1, "Vui lòng nhập họ và tên.")
      .max(150, "Họ và tên tối đa 150 ký tự.")
      .required("Vui lòng nhập họ và tên."),
    phone: yup
      .string()
      .trim()
      .default("")
      .matches(CREATE_USER_PHONE_PATTERN, {
        message: "Số điện thoại không hợp lệ.",
        excludeEmptyString: true,
      })
      .max(20, "Số điện thoại tối đa 20 ký tự.")
      .defined(),
    isActive: yup.boolean().required(),
    role: yup
      .mixed<AuthRole>()
      .oneOf(authRoles, "Vai trò không hợp lệ.")
      .required(),
    permissions: yup
      .array()
      .of(
        yup
          .mixed<AuthPermission>()
          .oneOf(authPermissions, "Quyền thao tác không hợp lệ.")
          .required(),
      )
      .required(),
    farmIds: yup.array().of(yup.string().required()).required(),
    pondIds: yup.array().of(yup.string().required()).required(),
  })
  .required();
