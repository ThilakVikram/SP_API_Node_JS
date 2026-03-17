import { response } from "express";
import { FBA_Inventory } from "./classes/FbaInventoryApi.js";
import { SpDataTypes } from "./classes/SpDataTypes.js";
import { WarehouseStock } from "./models/WarehouseStockTest.js";

const USFba = new FBA_Inventory(SpDataTypes.Region.NA, SpDataTypes.Marketplace.NA.US)
const DB = new WarehouseStock()

AllFbaGather()
async function AllFbaGather() {
    const Apis = {
        US:new FBA_Inventory(SpDataTypes.Region.NA, SpDataTypes.Marketplace.NA.US),
        CA:new FBA_Inventory(SpDataTypes.Region.NA, SpDataTypes.Marketplace.NA.CA),
        MX:new FBA_Inventory(SpDataTypes.Region.NA, SpDataTypes.Marketplace.NA.MX),
        UK:new FBA_Inventory(SpDataTypes.Region.EU, SpDataTypes.Marketplace.EU.UK),
        DE:new FBA_Inventory(SpDataTypes.Region.EU, SpDataTypes.Marketplace.EU.DE),
        JP:new FBA_Inventory(SpDataTypes.Region.FE, SpDataTypes.Marketplace.FE.JP)
    }
    for await (let [market,marketplace] of Object.entries(Apis)){
        await GetInventory(market,marketplace)
    }
    await DB.closeConnection()
}

async function GetInventory(market,marketplace) {
    let data_stored = 0
    for await (let data of marketplace.getInventorySummaries()) {
        const data2push = []
        for (let itemData of data) {
            process.stdout.write("\rStored " + market +" "+ data_stored)
            // process.stdout.clearScreenDown()
            data2push.push(WarehouseStock.modelTemplate(
                {
                    asin: itemData.asin,
                    fnsku: itemData.fnSku,
                    sku: itemData.sellerSku,
                    item_name: itemData.productName,
                    warehouse: "FBA "+market,
                    quantity: itemData.inventoryDetails.fulfillableQuantity,
                    damaged_quantity: itemData.inventoryDetails.unfulfillableQuantity.totalUnfulfillableQuantity,
                    overall_quantity: itemData.inventoryDetails.fulfillableQuantity + itemData.inventoryDetails.unfulfillableQuantity.totalUnfulfillableQuantity
                }
            ))
        }
        data_stored = data_stored + data.length
        await DB.insertMany(data2push)
        // console.log
        // break
    }
    console.log(" Completed "+market)
}
// GetInventory()