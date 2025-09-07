import General from "../general/general"
import Professionel5e from "../devices/professionel5e/professionel5e"
import { EheimClientConfig } from "./eheim-client-config"

class EheimClient {
    general: General
    professionel5e: Professionel5e

    /**
     * Create and authenticate a client for using the eheim api
     *
     * @param ip The ip adress of the device or the mesh master
     * @param auth Basic auth
     * @param config Optional configuration
     */
    constructor(config: EheimClientConfig) {
        this.general = new General(config)
        this.professionel5e = new Professionel5e(config)
    }
}

export default EheimClient
