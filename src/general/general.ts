import BaseService from "../common/base-service"
import { BrightnessOutOfRangeError } from "../common/exceptions"
import { IDeviceConfigResponse } from "./interfaces/device-config-response.interface"
import { IDeviceListResponse } from "./interfaces/device-list-response.interface"
import { IDeviceUpdateResponse } from "./interfaces/device-update-response.interface"

export default class General extends BaseService {
    /**
     * This endpoint provides detailed information about the device, including:
     * Device Name Software version Whether an update is available Timezone and
     * other important details...
     *
     * @param mac - Mac adress of the device
     * @returns Device configuration {@link IDeviceConfigResponse}
     * @throws {ApiError}
     */
    async getDeviceConfig(mac: string): Promise<IDeviceConfigResponse> {
        return await this.httpClient.get<IDeviceConfigResponse>("/userdata", {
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
     * @returns List of all devices {@link IDeviceListResponse}
     * @throws {ApiError}
     */
    async getDeviceList(): Promise<IDeviceListResponse> {
        return await this.httpClient.get<IDeviceListResponse>("/devicelist")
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
        if (brightness < 0 || brightness > 100) {
            throw new BrightnessOutOfRangeError(
                "Brightness not within range 0 - 100",
            )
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
     * @throws {ApiError}
     */
    async updateDevice(
        mac: string,
    ): Promise<IDeviceUpdateResponse | "success"> {
        return await this.httpClient.post<IDeviceUpdateResponse | "success">(
            "/doupdate",
            {
                to: mac,
            },
        )
    }
}
