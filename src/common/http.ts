import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios"

export interface Auth {
    username: string
    password: string
}

export interface HttpConfig {
    basePath: string
}

class EheimApiError extends Error {
    status?: number
    data?: unknown

    constructor(message: string, status?: number, data?: unknown) {
        super(message)
        this.name = "ApiError"
        this.status = status
        this.data = data
    }
}

export default class HttpClient {
    private client: AxiosInstance

    private axiosRequestConfig: AxiosRequestConfig

    private httpConfig: HttpConfig = {
        basePath: "/api",
    }

    constructor(baseURL: string, auth: Auth, config?: HttpConfig) {
        if (config) {
            this.httpConfig = config
        }

        this.client = axios.create({
            baseURL: "http://" + baseURL + this.httpConfig.basePath,
        })

        this.axiosRequestConfig = {
            auth,
        }
    }

    async get<T>(path: string, params?: { [key: string]: any }): Promise<T> {
        console.log(`GET: ${this.client.getUri()}${path}`) // TODO: Better logging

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
