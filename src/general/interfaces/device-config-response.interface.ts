import { MeasurementSystem } from "../../common/enums/measurement-system.enum"

export interface IDeviceConfigResponse {
    /** Message title. Default value: USRDTA */
    title: string

    /**
     * The source identifier in MAC address format. Helps identify the origin of
     * the message.
     */
    from: string

    /**
     * The device name assigned to each EHEIM Digital product, helping to
     * identify and distinguish it from other devices in the network.
     */
    name: string

    /**
     * The aquarium name assigned to the aquarium that the device is connected
     * to or controlling, helping to easily identify the aquarium within your
     * setup.
     */
    aqName: string

    /**
     * The hardware version number indicates the specific version of the
     * device's physical components, helping to identify its model type.
     */
    version: number

    /**
     * The preferred language configured on the device for displaying
     * information and interacting with the user interface.
     */
    language: Language

    /**
     * The timezone offset indicates the difference, in hours, between the
     * device's local time and Coordinated Universal Time (UTC).
     */
    timezone: number

    /**
     * The timezone ID is a unique identifier that represents the specific
     * timezone in which the device operates.
     */
    tID: number

    /** Indicates whether the device is set to observe Daylight Saving Time. */
    dst: boolean

    /** The tank configuration defines the overall name of the device. */
    tankconfig: string

    /**
     * The power consumption refers to the amount of electrical energy the
     * device uses at full load operation, typically measured in watts (W).
     */
    power: string

    /**
     * The network mode indicates the device's connection status. AP (Access
     * Point) or ST (Station).
     */
    netmode: "AP" | "ST"

    /** The host name is a unique label assigned to the device on the network. */
    host: string

    /**
     * The group ID is a unique identifier that associates the device with a
     * specific group or category within a system.
     */
    groupID: string

    /** Indicates if meshing is enabled or disabled. */
    meshing: boolean

    /**
     * The first start indicator flag is a status marker that indicates whether
     * the device is being powered on for the first time.
     */
    firstStart: boolean

    /**
     * The version of the web server and the webpage refers to the specific
     * release numbers of the server software and the web interface that the
     * device uses.
     */
    revision: [number, number]

    /**
     * An array of build timestamps. The first entry represents the timestamp of
     * the web server. The second entry is the timestamp of the webpage.
     */
    build: [string, string]

    /**
     * An array of latest available revision numbers lists the most recent
     * version numbers for different hardware architectures.
     */
    latestAvailableRevision: [number, number, number, number]

    /**
     * Indicates whether a newer version of the device's firmware is accessible
     * for installation.
     */
    firmwareAvailable: boolean

    /**
     * The software change indicator is a status flag that signals whether any
     * changes or updates have been made.
     */
    softChange: boolean

    /**
     * The email address is the recipient address where status updates or alert
     * notifications from the device are sent.
     */
    emailAddr: string

    /** Indicates whether the status email feature is enabled or disabled. */
    stMail: boolean

    /**
     * The status mail mode defines the configuration settings for sending
     * status emails from the device.
     */
    stMailMode: boolean

    /** First timepoint at which the status mail will be sent. */
    fstTime: number

    /** Second timepoint at which the status mail will be sent. */
    sstTime: number

    /**
     * The total operating time in minutes represents the cumulative amount of
     * time the device has been powered on.
     */
    liveTime: number

    /** The user name that will be displayed in the emails sent by the device. */
    usrName: string

    /** The unit indicator specifies the measurement system used by the device. */
    unit: MeasurementSystem

    /** Indicates whether the device is configured for showroom purposes. */
    demoUse: boolean

    /**
     * The system LED brightness level refers to the adjustable intensity of the
     * device's LED indicators.
     */
    sysLED: number
}
