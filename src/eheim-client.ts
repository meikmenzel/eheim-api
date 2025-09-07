import HttpClient, { Auth, HttpConfig } from "./common/http"
import General from "./general"
import Professionel5e from "./devices/professionel5e"

class EheimClient {
    private httpClient: HttpClient

    general: General
    professionel5e: Professionel5e

    constructor(ip: string, auth: Auth, config?: HttpConfig) {
        this.httpClient = new HttpClient(ip, auth, config)

        this.general = new General(this.httpClient)
        this.professionel5e = new Professionel5e(this.httpClient)
    }
}

export default EheimClient
