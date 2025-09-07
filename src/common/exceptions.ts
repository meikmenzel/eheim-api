class BaseError extends Error {
    status?: number
    data?: unknown

    constructor(message: string, status?: number, data?: unknown) {
        super(message)
        this.name = "ApiError"
        this.status = status
        this.data = data
    }
}

export class EheimApiError extends BaseError {}
export class InvalidMacAdressError extends BaseError {}
export class FlowRateOutOfRangeError extends BaseError {}
export class InvalidFlowRateError extends BaseError {}
export class NotFoundError extends BaseError {}
export class BrightnessOutOfRangeError extends BaseError {}
