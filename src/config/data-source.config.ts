import { DataSource, DataSourceOptions } from "typeorm";
import { config } from 'dotenv';
 
config()
const dataSourceOptions:DataSourceOptions={
      type: "postgres",
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities:["dist/**/*.entity{ .ts,.js}"],
      synchronize: true,
      logging:false,
      migrations:["dist/database/migrations/*{.ts ,.js}"],
      migrationsTableName: "migrations_typeorm", 
      migrationsRun: true,
};

const dataSource = new DataSource(dataSourceOptions);
export default {dataSourceOptions, dataSource};
