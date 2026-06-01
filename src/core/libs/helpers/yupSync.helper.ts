import type { FormInstance } from "antd";
import type { Rule } from "antd/es/form";
import { ValidationError, type AnyObjectSchema } from "yup";

export const yupSync = <TValues extends object>(
  schema: AnyObjectSchema,
  fieldName: keyof TValues & string,
  form: FormInstance<TValues>,
): Rule => ({
  validator: () => {
    try {
      schema.validateSyncAt(fieldName, form.getFieldsValue(true), {
        abortEarly: false,
      });

      return Promise.resolve();
    } catch (error) {
      if (error instanceof ValidationError) {
        return Promise.reject(
          new Error(error.errors[0] ?? "Giá trị không hợp lệ."),
        );
      }

      if (error instanceof Error) {
        return Promise.reject(error);
      }

      return Promise.reject(new Error("Giá trị không hợp lệ."));
    }
  },
});
