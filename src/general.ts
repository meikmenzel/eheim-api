import BaseService from "./common/base-service"
import HttpClient from "./common/http"
import { validateMacAdress } from "./common/validator"

export enum Language {
    DE = "DE",
    EN = "EN",
    FR = "FR",
    ES = "ES",
    CZ = "CZ",
    I = "I",
    CHN = "CHN",
    JP = "JP",
    RU = "RU",
    PL = "PL",
    UA = "UA",
    NL = "NL",
    PT = "PT",
    TR = "TR",
}

export enum Unit {
    METRIC = "METRIC",
    IMPERIAL = "IMPERIAL",
}

export interface DeviceConfigResponse {
    title: string
    from: string
    name: string
    aqName: string
    version: number
    language: Language
    timezone: number
    tID: number
    dst: boolean
    tankconfig: string
    power: string
    netmode: "AP" | "ST"
    host: string
    groupID: string
    meshing: boolean
    firstStart: boolean
    revision: [number, number]
    build: [string, string]
    latestAvailableRevision: [number, number, number, number]
    firmwareAvailable: boolean
    softChange: boolean
    emailAddr: string
    stMail: boolean
    stMailMode: boolean
    fstTime: number
    sstTime: number
    liveTime: number
    usrName: string
    unit: Unit
    demoUse: boolean
    sysLED: number
}

export interface DeviceListResponse {
    clientList: string[]
    clientIPList: string[]
}

export interface DeviceUpdateResponse {
    currentVersion: string
    availableVersion: string
}

export default class General extends BaseService {
    /**
     * This endpoint provides detailed information about the device, including:
     * Device Name Software version Whether an update is available Timezone and
     * other important details...
     *
     * @param mac - Mac adress of the device
     * @returns Device configuration {@link DeviceConfigResponse}
     * @throws {ApiError}
     */
    async getDeviceConfig(mac: string): Promise<DeviceConfigResponse> {
        validateMacAdress(mac)

        return await this.httpClient.get<DeviceConfigResponse>("/userdata", {
            to: mac,
        })
    }

    /**
     * This provides a list of all device MAC and IP addresses that are
     * connected to the master system. Each entry corresponds to a unique
     * device, identified by its MAC and IP address, allowing you to see all
     * devices currently linked to the master for easy identification and
     * management.
     *
     * @returns List of all devices {@link DeviceListResponse}
     * @throws {ApiError}
     */
    async getDeviceList(): Promise<DeviceListResponse> {
        return await this.httpClient.get<DeviceListResponse>("/devicelist")
    }

    /**
     * The brightness level of the status LED allows users to adjust how bright
     * the LED indicator lights up on the device. This setting can help improve
     * visibility in various lighting conditions or reduce brightness to avoid
     * distractions, providing flexibility for user preferences and
     * environmental needs.
     *
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @param brightness Sets the brightness level of the status LED in percent
     *   (%).
     * @returns
     */
    async setLedBrightness(mac: string, brightness: number): Promise<void> {
        validateMacAdress(mac)

        if (brightness < 0 || brightness > 100) {
            throw new Error("Brightness not within range 0 - 100")
        }

        return await this.httpClient.post("/brightness", {
            to: mac,
            sysLED: brightness,
        })
    }

    /**
     * @param mac The MAC address of the device that the message is intended
     *   for.
     * @returns When an update is available, the device will initiate the update
     *   process. This involves downloading and installing the latest firmware
     *   or software version to ensure optimal performance and access to new
     *   features. Otherwise it returns "success".
     */
    async updateDevice(mac: string): Promise<DeviceUpdateResponse | "success"> {
        validateMacAdress(mac)

        return await this.httpClient.post<DeviceUpdateResponse>("/doupdate", {
            to: mac,
        })
    }
}
