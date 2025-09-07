import { validateMacAdress } from "../validator"

export class BaseDeviceRequest {
    to: string

    constructor(to: string) {
        validateMacAdress(to)
        this.to = to
    }
}
