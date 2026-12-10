import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

// LOGGING TEMPORAL PARA DEBUGGING
console.log('🔍 COTIZADOR DB CONFIG:');
console.log('Host:', process.env.COTIZADOR_DB_HOST);
console.log('Port:', process.env.COTIZADOR_DB_PORT);
console.log('Username:', process.env.COTIZADOR_DB_USERNAME);
console.log(
  'Password:',
  process.env.COTIZADOR_DB_PASSWORD ? '***EXISTE***' : 'UNDEFINED',
);
console.log('Database:', process.env.COTIZADOR_DB_DATABASE);
console.log('---');

export const cotizadorConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: process.env.COTIZADOR_DB_HOST,
  port: parseInt(process.env.COTIZADOR_DB_PORT, 10),
  username: process.env.COTIZADOR_DB_USERNAME,
  password: process.env.COTIZADOR_DB_PASSWORD,
  database: process.env.COTIZADOR_DB_DATABASE,
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: false,
  migrationsRun: false,
  logging: true, // Habilitamos logging temporal
};
