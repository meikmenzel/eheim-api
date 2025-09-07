import { Auth, HttpConfig } from "../common/http"

export class EheimClientConfig {
    ip: string
    auth: Auth
    config?: HttpConfig

    constructor(ip: string, auth: Auth, config?: HttpConfig) {
        this.ip = ip
        this.auth = auth
        this.config = config
    }
}
