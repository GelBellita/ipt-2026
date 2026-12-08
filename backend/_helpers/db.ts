import config from '../config';
import mysql from 'mysql2/promise';
import { Sequelize } from 'sequelize';
import accountModel from '../accounts/account.model';
import refreshTokenModel from '../accounts/refresh-token.model';

const db: any = {};
export default db;

initialize();

async function initialize() {
    const { host, port, user, password, database, dialect, storage } = config.database;
    let sequelize: Sequelize;

    if (dialect === 'sqlite') {
        sequelize = new Sequelize({ dialect: 'sqlite', storage, logging: false });
    } else {
        const connection = await mysql.createConnection({ host, port, user, password });
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
        await connection.end();

        sequelize = new Sequelize(database, user, password, {
            host,
            port,
            dialect: 'mysql',
            timezone: '+00:00'
        });
    }

    db.Account = accountModel(sequelize);
    db.RefreshToken = refreshTokenModel(sequelize);

    db.Account.hasMany(db.RefreshToken, { onDelete: 'CASCADE' });
    db.RefreshToken.belongsTo(db.Account);

    await sequelize.sync();
}