import BaseService from "../../common/base-service"
import { NotFoundError } from "../../common/exceptions"
import { PowerState } from "../../common/enums/power-state.enum"
import { IProfessionel5eStatusResponse } from "./interfaces/professionel5e-status-response.interface"
import { IPowerStatus } from "../../common/interfaces/power-status.interface"
import { ManualModeRequest } from "./dtos/manual-mode.dto"
import { ConstantModeRequest } from "./dtos/constant-mode.dto"
import { BioModeRequest } from "./dtos/bio-mode.dto"
import { EheimClientConfig } from "../../eheim-client/eheim-client-config"

export default class Professionel5e extends BaseService {
    constructor(config: EheimClientConfig) {
        super(config)
    }

    /**
     * Returns informations about the filter
     *
     * @param mac The Value has to be the MAC Adress from the target Device
     * @returns {StatusRespone}
     * @throws {ApiError}
     */
    async getStatus(mac: string): Promise<IProfessionel5eStatusResponse> {
        const response =
            await this.httpClient.get<IProfessionel5eStatusResponse>(
                "/professionel5e",
                {
                    to: mac,
                },
            )

        if (!response) {
            throw new NotFoundError(`Filter not found: ${mac}`)
        }

        return response
    }

    /**
     * Turns on the filter
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @throws {ApiError}
     */
    async setPowerState(mac: string, powerState: PowerState): Promise<void> {
        await this.changeState(mac, powerState)
    }

    /**
     * Toggles the filter state
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @returns {FilterStatus}
     * @throws {ApiError}
     */
    async togglePowerState(mac: string): Promise<IPowerStatus> {
        const filter = await this.getStatus(mac)

        const newState =
            filter.filterActive == 1 ? PowerState.OFF : PowerState.ON

        this.changeState(mac, newState)

        return {
            status: filter.filterActive == 1 ? PowerState.OFF : PowerState.ON,
        }
    }

    /**
     * Sets the frequency of the Filter
     *
     * @param data The data to set the filter to manual mode
     *   {@link https://api.eheimdigital.com/docs/eheim_digital_api/professionel-5-emanual-mode}
     * @throws {ApiError}
     */
    async setManualMode(data: ManualModeRequest): Promise<void> {
        await this.httpClient.post("/professionel5e/manual", data)
    }

    /**
     * Set the constant flow rate of the filter by flow rates in liters or
     * gallons
     *
     * @param data The data to set the filter to constant flow mode
     *   {@link https://api.eheimdigital.com/docs/eheim_digital_api/professionel-5-econstant-mode}
     * @param measurementSystem METRIC or IMPERIAL
     * @throws {ApiError}
     */
    async setConstantFlowMode(data: ConstantModeRequest): Promise<void> {
        await this.httpClient.post("/professionel5e/constant", data)
    }

    async setBioMode(data: BioModeRequest): Promise<void> {
        await this.httpClient.post("/professionel5e/bio", data)
    }

    private async changeState(mac: string, state: PowerState): Promise<void> {
        await this.httpClient.post("/professionel5e/active", {
            to: mac,
            active: state === PowerState.ON ? 1 : 0,
        })
    }
}
