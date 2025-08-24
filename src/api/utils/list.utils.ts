import { isNull, isEmpty } from "lodash";

export class ListUtils {
  public static isEmptyList<T>(list: Array<T>): boolean {
    return !list || isEmpty(list) || isNull(list);
  }
}

export const normalizeValue = (value: string): number => {
  const sanitizedValue = value ? value.replace(/[%R$.]/g, "") : "";
  const normalizedValue = sanitizedValue.replace(",", ".");
  const floatValue = parseFloat(sanitizedValue);

  return floatValue;
};

export function validValeu(value: any): any {
  return value != null ? value : 0;
}

export function validNumber(value: any) {
  if (value === null || value === undefined || isNaN(value)) {
    return 0;
  }
  return value;
}

export function limparCaracteresCNPJCPF(string) {
  return string.replace(/[\/.;\-]/g, ""); // Esta expressão regular remove '/', '.', ';' e '-'
}
