import { BaseDeviceRequest } from "../../../common/dtos/base-device-request.dto"
import { validateIfInRange, validateInteger } from "../../../common/validator"
import { frequencies } from "../constants"
import { FilterModel } from "../enums/filter-model.enum"

export class ManualModeRequest extends BaseDeviceRequest {
    frequency: number

    constructor(mac: string, filterModel: FilterModel, flowRate: number) {
        super(mac)

        validateIfInRange("flowRate", flowRate, 0, 14)
        validateInteger("flowRate", flowRate)

        this.frequency = frequencies[filterModel][flowRate] * 100
    }
}
