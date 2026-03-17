import { FbainventorySpApi } from "@amazon-sp-api-release/amazon-sp-api-sdk-js"
import SpApiParent from "./SpApiParent.js";
import { writeFile } from "fs"

// const FbaInventory = new FbainventorySpApi.ApiClient()
// FbaInventory.enableAutoRetrievalAccessToken()
// baseUrl
// clientId
// clientSecret
// refreshToken

export class FBA_Inventory extends SpApiParent {
    constructor(region, marketplace) {
        super(region, marketplace)
        // console.log(this)
        this.ApiClient = new FbainventorySpApi.ApiClient(this.baseUrl)
        this.ApiClient.enableAutoRetrievalAccessToken(
            this.clientId,
            this.clientSecret,
            this.refreshToken
        )
    }
    async* getInventorySummaries(nextToken = undefined) {
        // yield "hi"
        // return undefined
        const inventorySummaries = new FbainventorySpApi.FbaInventoryApi(this.ApiClient)
        while (nextToken != "") {
            try {
                const response = await inventorySummaries.getInventorySummaries(
                    "Marketplace",
                    this.marketplaceId,
                    [this.marketplaceId],
                    {
                        details: true,
                        nextToken
                    }
                )
                if (response.errors) {
                    console.log(response.errors)
                }
                const token = response?.pagination?.nextToken
                nextToken = token ? token : ""
                yield response.payload.inventorySummaries
            }
            catch (err) {
                if (err.code === 'ETIMEDOUT' || err.code === 'ECONNRESET') {
                    console.log("Network timeout. Retrying...");

                    await new Promise(res => setTimeout(res, 3000));
                    continue; 
                }
                switch (err.status) {
                    case 429:
                        await new Promise(res => setTimeout(res, 3000))
                        continue
                    default:
                        throw new Error(err.status || err)
                }
            }
            if (false)
                break
        }
    }
}