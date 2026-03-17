// import {clientID,clientSecret,naRefreshToken,euRefreshToken,feRefreshToken} from "../../config.js"
import { CLIENT_ID, CLIENT_SECRET, EU_REFRESH_TOKEN, FE_REFRESH_TOKEN, NA_REFRESH_TOKEN } from "../../config.js"
import { SpDataTypes } from "./SpDataTypes.js"

export default class SpApiParent {
    baseUrl
    clientId
    clientSecret
    refreshToken
    marketplaceId
    constructor(region = SpDataTypes.Region.None, marketplace = SpDataTypes.Marketplace.None) {
        if([region,marketplace].includes(undefined))
            throw new Error("Missing Parameter Import SpDataTypes and Use it for Region and Marketplace")
        this.baseUrl = (()=>{
            switch(region){
                case "NA":
                    return "https://sellingpartnerapi-na.amazon.com"
                case "EU":
                    return "https://sellingpartnerapi-eu.amazon.com"
                case "FE":
                    return "https://sellingpartnerapi-fe.amazon.com"
            }
        })()
        this.clientId = CLIENT_ID
        this.clientSecret = CLIENT_SECRET
        this.refreshToken = (()=>{
            switch(region){
                case "NA":
                    return NA_REFRESH_TOKEN
                case "EU":
                    return EU_REFRESH_TOKEN
                case "FE":
                    return FE_REFRESH_TOKEN
            }
        })()
        this.marketplaceId = SpDataTypes.MarketplaceId[region][marketplace]
    }
}