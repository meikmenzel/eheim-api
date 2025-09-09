import { IAuth } from "../common/http/interfaces/auth.interface"
import { IHttpConfig } from "../common/http/interfaces/http-config.interface"

export class EheimClientConfig {
    ip: string
    auth: IAuth
    config?: IHttpConfig

    constructor(ip: string, auth: IAuth, config?: IHttpConfig) {
        this.ip = ip
        this.auth = auth
        this.config = config
    }
}
