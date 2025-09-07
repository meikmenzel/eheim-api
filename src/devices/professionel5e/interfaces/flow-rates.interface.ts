export interface IFlowRates {
    FILTER_350: IFlowRateValues
    FILTER_450: IFlowRateValues
    FILTER_600T: IFlowRateValues
    FILTER_700: IFlowRateValues
}

interface IFlowRateValues {
    LITERS: number[]
    GALLONS: number[]
}
