import { Sequelize } from "sequelize"
import { DB_HOST, DB_NAME, DB_PASSWORD, DB_USERNAME } from "../../config.js"
export class DatabaseParent {
    DB_NAME = DB_NAME
    DB_USERNAME = DB_USERNAME
    DB_PASSWORD = DB_PASSWORD
    DB_HOST = DB_HOST
    constructor() {
        // this.createConnection()
    }
    async createConnection(sequelizeInstance=new Sequelize()) {
        const sequelize = new Sequelize(
            DB_NAME,
            DB_USERNAME,
            DB_PASSWORD,
            {
                host: DB_HOST,
                dialect: "mysql"
            }
        )
        this.sequelize = sequelize
    }
    async init() {
        try {
            this.sequelize.authenticate()
        }
        catch(err){
            this.sequelize.close()
            throw new Error("Connection Erro")
        }
    }
    closeConnection() {
        this.sequelize.close()
    }
}