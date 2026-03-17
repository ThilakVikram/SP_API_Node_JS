import { DataTypes } from "sequelize"
import { DatabaseParent } from "./DatabaseParent.js"

export class WarehouseStock extends DatabaseParent {
    #model
    constructor(sequelize) {
        super()
        this.sequelize = sequelize
    }
    async #init() {
        try {
            this.sequelize.authenticate()
            return "Connection Success"
        }
        catch (err) {
            throw new Error("Connection Error")
        }
    }
    async #getTable() {
        this.table = this.sequelize.define(
            "WarehouseStock",
            {
                entry_id: {
                    type: DataTypes.BIGINT,
                    primaryKey: true,
                    autoIncrement: true,
                    allowNull: false
                },
                updated_date: {
                    type: DataTypes.DATEONLY,
                    defaultValue:DataTypes.NOW
                },

                asin: {
                    type: DataTypes.STRING(20)
                },

                sku: {
                    type: DataTypes.STRING(100)
                },

                fnsku: {
                    type: DataTypes.STRING(100)
                },

                item_name: {
                    type: DataTypes.STRING(500)
                },

                quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue:0
                },

                inbound_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue:0
                },
                outbound_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue:0
                },

                reviewing_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue:0
                },

                damaged_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue:0
                },

                overall_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue:0
                },

                warehouse: {
                    type: DataTypes.STRING(100)
                },

                warehouse_id: {
                    type: DataTypes.STRING(150),
                    allowNull:true
                },

                unstructured_name: {
                    type: DataTypes.STRING(150),
                    allowNull:true
                }
            },
            {
                tableName: "WarehouseStock",
                timestamps: false
            }
        )
        try {
            this.sequelize.sync()
            return "Table Success"
        }
        catch (err) {
            throw new Error("Table Error")
        }
    }
    async #insertOne(data) {
        try {
            return this.table.create(data)
        }
        catch (err) {
            throw new Error(err)
        }
    }
    static async tableTemplateData({ updated_date,
        asin,
        sku,
        fnsku,
        item_name,
        quantity,
        inbound_quantity,
        outbound_quantity,
        reviewing_quantity,
        damaged_quantity,
        overall_quantity,
        warehouse,
        warehouse_id,
        unstructured_name }) {
        return {
            updated_date,
            asin,
            sku,
            fnsku,
            item_name,
            quantity,
            inbound_quantity,
            outbound_quantity,
            reviewing_quantity,
            damaged_quantity,
            overall_quantity,
            warehouse,
            warehouse_id,
            unstructured_name
        }
    }
    async #insertMany(datas) {
        try {
            return await this.table.bulkCreate(datas)
        }
        catch (err) {
            throw new Error("Data not Inserted")
        }
    }
    async #getAllData(){
        this.table.findAll({
            where:{
                
            }
        })
    }
    static async insertOne(data){
        const model = new WarehouseStock()
        await model.createConnection()
        await model.#init()
        await model.#getTable()
        const res = await model.#insertOne(data)
        // model.closeConnection()
        return res
    }
    static async insertMany(data){
        const model = new WarehouseStock()
        // await model.createConnection()
        await model.#init()
        await model.#getTable()
        const res = await model.#insertMany(data)
        // model.closeConnection()
        return res;
    }

}