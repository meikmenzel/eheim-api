import { FlowRateOutOfRangeError, InvalidMacAdressError } from "./exceptions"

export function validateMacAdress(mac: string): void {
    const macRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/

    if (!macRegex.test(mac)) {
        throw new InvalidMacAdressError(`No valid mac adress: ${mac}`)
    }
}

export function validateIfInRange(
    parameterName: string,
    value: number,
    minValue: number,
    maxValue: number,
): void {
    if (value < minValue || value > maxValue) {
        throw new FlowRateOutOfRangeError(
            `${parameterName} must be between ${minValue} and ${maxValue}`,
        )
    }
}

export function validateInteger(parameterName: string, value: number): void {
    if (!Number.isInteger(value)) {
        throw new Error(`${parameterName} must be an integer`)
    }
}
