export function validateMacAdress(mac: string): void {
    const macRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/

    if (!macRegex.test(mac)) {
        throw new Error(`No valid mac adress: ${mac}`)
    }
}
