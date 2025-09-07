import HttpClient from "./http"

export default class BaseService {
    httpClient: HttpClient

    constructor(httpClient: HttpClient) {
        this.httpClient = httpClient
    }
}
