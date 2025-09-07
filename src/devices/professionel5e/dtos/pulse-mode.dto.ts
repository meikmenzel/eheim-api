import { BaseDeviceRequest } from "../../../common/dtos/base-device-request.dto"

export class PulseModeData extends BaseDeviceRequest {
    time_high: number
    time_low: number
    power_high: number
    power_low: number

    constructor(
        mac: string,
        time_high: number,
        time_low: number,
        power_high: number,
        power_low: number,
    ) {
        super(mac)
        this.time_high = time_high
        this.time_low = time_low
        this.power_high = power_high
        this.power_low = power_low
    }
}
