export interface IProfessionel5eStatusResponse {
    /** Message title */
    title: string

    /**
     * The source identifier in MAC address format. Helps identify the origin of
     * the message.
     */
    from: string

    /** The minimum rotor frequency of the filter */
    minFreq: number

    /** The maximum rotor frequency of the filter */
    maxFreq: number

    /** The maximum rotor frequency when constant flow regulation is turned off */
    maxFreqRglOff: number

    /** The current rotor frequency */
    freq: number

    /** The target rotor frequency */
    freqSoll: number

    /** The dynamic rotor frequency scaling value */
    dfs: number

    /** The factor for dynamic rotor frequency scaling */
    dfsFaktor: number

    /** The target step value (needed for constant flow) */
    sollStep: number

    /** The rotor speed of the pump in [Hz] (divide by 100) */
    rotSpeed: number

    /** The pump mode */
    pumpMode: number

    /** Indicates if the filter is active (1) or not (0) */
    filterActive: number

    /** The runtime of the filter pump in minutes */
    runTime: number

    /**
     * The current time of the internal filter pump clock. Not needed for API
     * use.
     */
    actualTime: number

    /** The total time until next service in hours */
    serviceHour: number

    /** The high target dynamic frequency scaling value for pump mode */
    pm_dfs_soll_high: number

    /** The low target dynamic frequency scaling value for pump mode */
    pm_dfs_soll_low: number

    /** The high time value for pump mode in seconds */
    pm_time_high: number

    /** The low time value for pump mode in seconds */
    pm_time_low: number

    /** The target dynamic frequency scaling value for day mode */
    nm_dfs_soll_day: number

    /** The target dynamic frequency scaling value for night mode */
    nm_dfs_soll_night: number

    /** The end time for night mode in minutes since midnight */
    end_time_night_mode: number

    /** The start time for night mode in minutes since midnight */
    start_time_night_mode: number

    /** The version number of the professionel5e hardware */
    version: number

    /** Indicates if the device is an EHEIM device (1) or an OEM product (0) */
    isEheim: boolean

    /** The remaining time in minutes until it restarts again */
    turnOffTime: number

    /**
     * The remaining time until the filter resumes its predefined settings
     * (feeding mode)
     */
    turnTimeFeeding: number

    /** The MAC address of the device that the message is intended for */
    to: string
}
