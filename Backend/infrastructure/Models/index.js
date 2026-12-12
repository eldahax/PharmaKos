const sequelize = require("../Database/database");

const { Sequelize } = require("sequelize");

const User = require("./User")(sequelize);
const Role = require("./Role")(sequelize);
const UserRole = require("./UserRole")(sequelize);
const Pharmacist = require("./Pharmacist")(sequelize);
const Administrator = require("./Administrator")(sequelize);
const Pharmacy = require("./Pharmacy")(sequelize);
const Branch = require("./Branch")(sequelize);
const Category = require("./Category")(sequelize);
const Medicine = require("./Medicine")(sequelize);
const BranchMedicine = require("./BranchMedicine")(sequelize);
const Favorite = require("./Favorite")(sequelize);
const Report = require("./Report")(sequelize);
const Reminder = require("./Reminder")(sequelize);
const Customer = require("./Customer")(sequelize);
const Contact = require("./Contact")(sequelize);
const WorkSchedule = require("./WorkSchedule")(sequelize);


User.belongsToMany(Role, {
    through: UserRole,
    foreignKey: "user_id",
    otherKey: "role_id",
    as: "roles"
});

Role.belongsToMany(User, {
    through: UserRole,
    foreignKey: "role_id",
    otherKey: "user_id",
    as: "users"
});

User.hasMany(UserRole, { foreignKey: "user_id", as: "userRoles" });
Role.hasMany(UserRole, { foreignKey: "role_id", as: "roleUsers" });

UserRole.belongsTo(User, { foreignKey: "user_id" });
UserRole.belongsTo(Role, { foreignKey: "role_id" });

User.hasOne(Pharmacist, { foreignKey: "user_id", as: "pharmacist" });
Pharmacist.belongsTo(User, { foreignKey: "user_id", as: "user" });

User.hasOne(Administrator, {
    foreignKey: "user_id",
    as: "administrator"
});

Administrator.belongsTo(User, {
    foreignKey: "user_id",
    as: "user"
});

User.hasOne(Customer, {
    foreignKey: "user_id",
    as: "customer"
});

Customer.belongsTo(User, {
    foreignKey: "user_id",
    as: "user"
});


Pharmacy.hasMany(Branch, {
    foreignKey: "pharmacy_id",
    sourceKey: "license_id",
    as: "branches"
});

Branch.belongsTo(Pharmacy, {
    foreignKey: "pharmacy_id",
    targetKey: "license_id",
    as: "pharmacy"
});


Category.hasMany(Medicine, {
    foreignKey: "category_id",
    as: "medicines"
});

Medicine.belongsTo(Category, {
    foreignKey: "category_id",
    as: "category"
});

Branch.belongsToMany(Medicine, {
    through: BranchMedicine,
    foreignKey: "branch_id",
    otherKey: "medicine_id",
    as: "medicines"
});

Medicine.belongsToMany(Branch, {
    through: BranchMedicine,
    foreignKey: "medicine_id",
    otherKey: "branch_id",
    as: "branches"
});


Branch.hasMany(BranchMedicine, {
    foreignKey: "branch_id",
    as: "branchMedicines"
});

BranchMedicine.belongsTo(Branch, {
    foreignKey: "branch_id",
    as: "branch"
});


Medicine.hasMany(BranchMedicine, {
    foreignKey: "medicine_id",
    as: "branchMedicines"
});

BranchMedicine.belongsTo(Medicine, {
    foreignKey: "medicine_id",
    as: "medicine"
});


Medicine.belongsToMany(User, {
    through: Favorite,
    foreignKey: "medicine_id",
    otherKey: "user_id",
    as: "users"
});

User.belongsToMany(Medicine, {
    through: Favorite,
    foreignKey: "user_id",
    otherKey: "medicine_id",
    as: "favoriteMedicines"
});

User.hasMany(Favorite, {
    foreignKey: "user_id",
    as: "favorites"
});

Medicine.hasMany(Favorite, {
    foreignKey: "medicine_id",
    as: "medicineFavorites"
});

Favorite.belongsTo(User, {
    foreignKey: "user_id",
    as: "user"
});

Favorite.belongsTo(Medicine, {
    foreignKey: "medicine_id",
    as: "medicine"
});



Report.belongsTo(Medicine, {
    foreignKey: "medicine_id",
    as: "medicine",
});

Medicine.hasMany(Report, {
    foreignKey: "medicine_id",
    as: "reports",
});

Report.belongsTo(Customer, {
    foreignKey: "customer_id",
    as: "customer",
});

Customer.hasMany(Report, {
    foreignKey: "customer_id",
    as: "reports",
});


Customer.hasMany(Reminder, {
    foreignKey: "customer_id",
    as: "reminders"
});

Reminder.belongsTo(Customer, {
    foreignKey: "customer_id",
    as: "customer"
});
Medicine.hasMany(Reminder, {
    foreignKey: "medicine_id",
    as: "reminders"
});

Reminder.belongsTo(Medicine, {
    foreignKey: "medicine_id",
    as: "medicine"
});

Branch.hasMany(WorkSchedule, {
    foreignKey: "branch_id",
    as: "workSchedules"
});

WorkSchedule.belongsTo(Branch, {
    foreignKey: "branch_id",
    as: "branch"
});

Branch.hasMany(Pharmacist, {
    foreignKey: "branch_id",
    as: "pharmacists"
});

Pharmacist.belongsTo(Branch, {
    foreignKey: "branch_id",
    as: "branch"
});

User.hasOne(Pharmacy, {
    foreignKey: "user_id",
    as: "pharmacy"
});

Pharmacy.belongsTo(User, {
    foreignKey: "user_id",
    as: "owner"
});



module.exports = {
    sequelize,
    Sequelize,
    User,
    Role,
    UserRole,
    Pharmacist,
    Administrator,
    Pharmacy,
    Branch,
    Category,
    Medicine,
    BranchMedicine,
    Favorite,
    Report,
    Reminder,
    Customer,
    Contact,
    WorkSchedule
};