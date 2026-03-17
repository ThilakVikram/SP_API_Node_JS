import dotenv from "dotenv"
dotenv.config(".env")


export const CLIENT_ID = process.env.SP_CLIENT_ID
export const CLIENT_SECRET = process.env.SP_CLIENT_SECRET
export const NA_REFRESH_TOKEN = process.env.SP_NA_REFRESH_TOKEN
export const EU_REFRESH_TOKEN = process.env.SP_EU_REFRESH_TOKEN
export const FE_REFRESH_TOKEN = process.env.SP_FE_REFRESH_TOKEN

export const DB_HOST = process.env.DB_HOST
export const DB_USERNAME = process.env.DB_USERNAME
export const DB_PASSWORD = process.env.DB_PASSWORD
export const DB_NAME = process.env.DB_NAME

export const DEFAULT_PORT = process.env.DefaultPort