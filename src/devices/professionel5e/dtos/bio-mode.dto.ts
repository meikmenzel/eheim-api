import { BaseDeviceRequest } from "../../../common/dtos/base-device-request.dto"
import { validateIfInRange, validateInteger } from "../../../common/validator"

export class BioModeRequest extends BaseDeviceRequest {
    flow_day: number
    flow_night: number
    start_time_night: number
    end_time_night: number

    constructor(
        to: string,
        flow_day: number,
        flow_night: number,
        start_time_night: number,
        end_time_night: number,
    ) {
        super(to)

        validateInteger("flow_day", flow_day)
        validateIfInRange("flow_day", flow_day, 0, 14)
        this.flow_day = flow_day

        validateInteger("flow_night", flow_night)
        validateIfInRange("flow_night", flow_night, 0, 14)
        this.flow_night = flow_night

        validateInteger("start_time_night", start_time_night)
        validateIfInRange("start_time_night", start_time_night, 0, 1440)
        this.start_time_night = start_time_night

        validateInteger("end_time_night", end_time_night)
        validateIfInRange("end_time_night", end_time_night, 0, 1440)
        this.end_time_night = end_time_night
    }
}
