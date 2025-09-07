import { BaseDeviceRequest } from "../../../common/dtos/base-device-request.dto"
import { validateInteger, validateIfInRange } from "../../../common/validator"

export class ConstantModeRequest extends BaseDeviceRequest {
    flowRate: number

    constructor(mac: string, flowRate: number) {
        super(mac)

        validateInteger("flowRate", flowRate)
        validateIfInRange("flowRate", flowRate, 0, 14)

        this.flowRate = flowRate
    }
}
