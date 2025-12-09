import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Admin = sequelize.define("Admin", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  admin_id: DataTypes.INTEGER,
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  password: DataTypes.STRING,
  phone: DataTypes.STRING,
  nip: DataTypes.STRING,
  role: DataTypes.STRING,
  institution: DataTypes.STRING,
  address: DataTypes.TEXT,
  profilePicture: DataTypes.TEXT('long'),
  signature: DataTypes.TEXT('long'),
}, {
  tableName: "admin", // ubah sesuai nama tabel di database kamu
  timestamps: false,
});

export default Admin;
