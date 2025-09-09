import { EheimClientConfig } from "../eheim-client/eheim-client-config"
import HttpClient from "./http/http"

export default class BaseService {
    httpClient: HttpClient

    constructor(eheimClientConfig: EheimClientConfig) {
        this.httpClient = new HttpClient(eheimClientConfig)
    }
}
