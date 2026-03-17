import { Sequelize, DataTypes } from "sequelize";
import { DatabaseParent } from "./DatabaseParent.js";

export class WarehouseStock extends DatabaseParent {
    #sequelize
    #table
    constructor() {
        super();
        this.#sequelize = new Sequelize(
            this.DB_NAME,
            this.DB_USERNAME,
            this.DB_PASSWORD,
            {
                host: this.DB_HOST,
                dialect: "mysql",
                logging:false
            }
        )
        this.#table = this.#sequelize.define(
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
                    defaultValue: DataTypes.NOW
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
                    defaultValue: 0
                },

                inbound_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue: 0
                },
                outbound_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue: 0
                },

                reviewing_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue: 0
                },

                damaged_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue: 0
                },

                overall_quantity: {
                    type: DataTypes.INTEGER,
                    defaultValue: 0
                },

                warehouse: {
                    type: DataTypes.STRING(100)
                },

                warehouse_id: {
                    type: DataTypes.STRING(150),
                    allowNull: true
                },

                unstructured_name: {
                    type: DataTypes.STRING(150),
                    allowNull: true
                }
            },
            {
                tableName:"warehousestock",
                timestamps:false
            }
        )
    }
    static modelTemplate({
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
    }) {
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
    async onConnectionSuccess() {
        this.#sequelize.authenticate()
        return this
    }
    async insertOne(data) {
        return this.#table.create(data)
    }
    async insertMany(datas) {
        return this.#table.bulkCreate(datas)
    }
    async closeConnection(){
        this.#sequelize.close()
    }
}