import BaseService from "../common/base-service"
import { validateMacAdress } from "../common/validator"

export interface StatusRespone {
    title: string
    from: string
    minFreq: number
    maxFreq: number
    maxFreqRglOff: number
    freq: number
    freqSoll: number
    dfs: number
    dfsFaktor: number
    sollStep: number
    rotSpeed: number
    pumpMode: number
    filterActive: number
    runTime: number
    actualTime: number
    serviceHour: number
    pm_dfs_soll_high: number
    pm_dfs_soll_low: number
    pm_time_high: number
    pm_time_low: number
    nm_dfs_soll_day: number
    nm_dfs_soll_night: number
    end_time_night_mode: number
    start_time_night_mode: number
    version: number
    isEheim: boolean
    turnOffTime: number
    turnTimeFeeding: number
    to: string
}

enum FilterState {
    ON = "ON",
    OFF = "OFF",
}

export interface FilterStatus {
    status: FilterState
}

export enum FilterModel {
    FILTER_350 = "FILTER_350",
    FILTER_450 = "FILTER_450",
    FILTER_600T = "FILTER_600T",
    FILTER_700 = "FILTER_700",
}

export default class Professionel5e extends BaseService {
    private filter350Frequencies = [
        35, 37.5, 40.5, 43, 45.5, 48, 51, 53.5, 56, 59, 61.5, 64, 66.5, 69.5,
        72,
    ]

    private filter450Frequencies = [
        35, 38, 41, 44, 46.5, 49.5, 52.5, 55.5, 58.5, 61.5, 64.5, 67, 70, 73,
        76,
    ]

    private filter600tFrequencies = [
        35, 38, 41.5, 44.5, 48, 51, 54, 57.5, 60.5, 64, 67, 70, 73.5, 76.5, 80,
    ]

    private filter700frequencies = this.filter600tFrequencies

    /**
     * Returns informations about the filter
     *
     * @param mac The Value has to be the MAC Adress from the target Device
     * @returns {StatusRespone}
     */
    async status(mac: string): Promise<StatusRespone> {
        validateMacAdress(mac)

        const response = await this.httpClient.get<StatusRespone>(
            "/professionel5e",
            {
                to: mac,
            },
        )
        return response
    }

    /**
     * Turns on the filter
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     */
    async turnOn(mac: string): Promise<void> {
        await this.changeState(mac, FilterState.ON)
    }

    /**
     * Turns off the filter
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     */
    async turnOff(mac: string): Promise<void> {
        await this.changeState(mac, FilterState.OFF)
    }

    /**
     * Toggles the filter state
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @returns {FilterStatus}
     */
    async toggleState(mac: string): Promise<FilterStatus> {
        validateMacAdress(mac)

        const filter = await this.status(mac)

        if (!filter) {
            throw new Error(`Filter not found: ${mac}`)
        }

        const newState =
            filter.filterActive == 1 ? FilterState.OFF : FilterState.ON

        this.changeState(mac, newState)

        return {
            status: filter.filterActive == 1 ? FilterState.OFF : FilterState.ON,
        }
    }

    private async changeState(mac: string, state: FilterState): Promise<void> {
        validateMacAdress(mac)

        await this.httpClient.post("/professionel5e/active", {
            to: mac,
            active: state === FilterState.ON ? 1 : 0,
        })
    }

    /**
     * Sets the frequency of the Filter 350.
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @param frequency Frequency in Hz (35 - 72). Refer to
     *   {@link https://api.eheimdigital.com/docs/eheim_digital_api/professionel-5-emanual-mode}
     */
    async setManualFrequencyForFilter350ByFrequency(
        mac: string,
        frequency: number,
    ): Promise<void> {
        if (!this.filter350Frequencies.includes(frequency)) {
            throw new Error(`Wrong frequency: ${frequency}`)
        }

        await this.setFrequency(mac, frequency * 100)
    }

    /**
     * Sets the frequency of the Filter 450.
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @param frequency Frequency in Hz (35 - 76, depending on the model). Refer
     *   to
     *   {@link https://api.eheimdigital.com/docs/eheim_digital_api/professionel-5-emanual-mode}
     */
    async setManualFrequencyForFilter450ByFrequency(
        mac: string,
        frequency: number,
    ): Promise<void> {
        if (!this.filter450Frequencies.includes(frequency)) {
            throw new Error(`Wrong frequency: ${frequency}`)
        }

        await this.setFrequency(mac, frequency * 100)
    }

    /**
     * Sets the frequency of the Filter 450.
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @param frequency Frequency in Hz (35 - 80, depending on the model). Refer
     *   to
     *   {@link https://api.eheimdigital.com/docs/eheim_digital_api/professionel-5-emanual-mode}
     */
    async setManualFrequencyForFilter600tByFrequency(
        mac: string,
        frequency: number,
    ): Promise<void> {
        if (!this.filter600tFrequencies.includes(frequency)) {
            throw new Error(`Wrong frequency: ${frequency}`)
        }

        await this.setFrequency(mac, frequency * 100)
    }

    /**
     * Sets the frequency of the Filter 450.
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @param frequency Frequency in Hz (35 - 80, depending on the model). Refer
     *   to
     *   {@link https://api.eheimdigital.com/docs/eheim_digital_api/professionel-5-emanual-mode}
     */
    async setManualFrequencyForFilter700ByFrequency(
        mac: string,
        frequency: number,
    ): Promise<void> {
        if (!this.filter700frequencies.includes(frequency)) {
            throw new Error(`Wrong frequency: ${frequency}`)
        }

        await this.setFrequency(mac, frequency * 100)
    }

    /**
     * Sets the frequency of the Filter 350.
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @param step Step of the frequency (0-14). Refer to
     *   {@link https://api.eheimdigital.com/docs/eheim_digital_api/professionel-5-emanual-mode}
     */
    async setManualFrequencyByStep(
        mac: string,
        filterModel: FilterModel,
        step: number,
    ): Promise<void> {
        if (step < 0 || step > 14) {
            throw new Error(`Step not in range 0-14: ${step}`)
        }

        let frequency: number

        switch (filterModel) {
            case FilterModel.FILTER_350:
                frequency = this.filter350Frequencies[step]
                break
            case FilterModel.FILTER_450:
                frequency = this.filter450Frequencies[step]
                break
            case FilterModel.FILTER_600T:
                frequency = this.filter600tFrequencies[step]
                break
            case FilterModel.FILTER_700:
                frequency = this.filter700frequencies[step]
        }

        await this.setFrequency(mac, frequency * 100)
    }

    private async setFrequency(mac: string, frequency: number): Promise<void> {
        validateMacAdress(mac)

        await this.httpClient.post("/professionel5e/manual", {
            to: mac,
            frequency,
        })
    }
}
