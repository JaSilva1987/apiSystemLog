"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.limparCaracteresCNPJCPF = exports.validNumber = exports.validValeu = exports.normalizeValue = exports.ListUtils = void 0;
const lodash_1 = require("lodash");
class ListUtils {
    static isEmptyList(list) {
        return !list || (0, lodash_1.isEmpty)(list) || (0, lodash_1.isNull)(list);
    }
}
exports.ListUtils = ListUtils;
const normalizeValue = (value) => {
    const sanitizedValue = value ? value.replace(/[%R$.]/g, "") : "";
    const normalizedValue = sanitizedValue.replace(",", ".");
    const floatValue = parseFloat(sanitizedValue);
    return floatValue;
};
exports.normalizeValue = normalizeValue;
function validValeu(value) {
    return value != null ? value : 0;
}
exports.validValeu = validValeu;
function validNumber(value) {
    if (value === null || value === undefined || isNaN(value)) {
        return 0;
    }
    return value;
}
exports.validNumber = validNumber;
function limparCaracteresCNPJCPF(string) {
    return string.replace(/[\/.;\-]/g, "");
}
exports.limparCaracteresCNPJCPF = limparCaracteresCNPJCPF;
//# sourceMappingURL=list.utils.js.map