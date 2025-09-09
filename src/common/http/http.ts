import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios"
import { EheimApiError } from "../exceptions"
import { validateMacAdress } from "../validator"
import { EheimClientConfig } from "../../eheim-client/eheim-client-config"
import { IHttpConfig } from "./interfaces/http-config.interface"

export default class HttpClient {
    private client: AxiosInstance

    private axiosRequestConfig: AxiosRequestConfig

    private httpConfig: IHttpConfig = {
        basePath: "/api",
        protocol: "http",
        timeout: 5000,
    }

    constructor(eheimClientConfig: EheimClientConfig) {
        this.httpConfig = eheimClientConfig.config ?? this.httpConfig

        this.client = axios.create({
            baseURL:
                this.httpConfig.protocol +
                "://" +
                eheimClientConfig.ip +
                this.httpConfig.basePath,
            timeout: this.httpConfig.timeout,
            headers: {
                "Content-Type": "application/json",
            },
        })

        this.axiosRequestConfig = {
            auth: eheimClientConfig.auth,
        }
    }

    async get<T>(path: string, params?: { [key: string]: any }): Promise<T> {
        console.log(`GET: ${this.client.getUri()}${path}`) // TODO: Better logging

        if (params?.to) {
            validateMacAdress(params.to)
        }

        try {
            const response = await this.client.get<T>(path, {
                ...this.axiosRequestConfig,
                params,
            })
            return response.data
        } catch (err) {
            throw this.handleError(err)
        }
    }

    async post<T>(path: string, data?: { [key: string]: any }): Promise<T> {
        console.log(`POST: ${this.client.getUri()}${path}`)
        console.log(`Body: ${JSON.stringify(data)}`)

        if (data?.to) {
            validateMacAdress(data.to)
        }

        try {
            const response = await this.client.post<T>(
                path,
                JSON.stringify(data),
                this.axiosRequestConfig,
            )
            return response.data
        } catch (err) {
            throw this.handleError(err)
        }
    }

    private handleError(err: unknown): EheimApiError {
        if (axios.isAxiosError(err)) {
            const axiosError = err as AxiosError
            return new EheimApiError(
                axiosError.message,
                axiosError.response?.status,
                axiosError.response?.data,
            )
        }
        return new EheimApiError("Unknown error")
    }
}
