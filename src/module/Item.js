import { DataTypes } from "sequelize";
import { sequelize } from "../../../src/db.js";
import { User } from "../../../src/models/User.js";

export const Item = sequelize.define("Item", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
}, {
  tableName: "items",
  timestamps: true
});

// Relations
User.hasMany(Item, { foreignKey: "userId", as: "items" });
Item.belongsTo(User, { foreignKey: "userId", as: "owner" });
