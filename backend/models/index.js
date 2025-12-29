import User from './User.js';
import Medicine from './Medicine.js';
import Cart from './Cart.js';
import CartItem from './CartItem.js';

// Define relationships
User.hasOne(Cart, { foreignKey: 'userId', onDelete: 'CASCADE' });
Cart.belongsTo(User, { foreignKey: 'userId' });

Cart.hasMany(CartItem, { foreignKey: 'cartId', onDelete: 'CASCADE' });
CartItem.belongsTo(Cart, { foreignKey: 'cartId' });

Medicine.hasMany(CartItem, { foreignKey: 'medicineId', onDelete: 'CASCADE' });
CartItem.belongsTo(Medicine, { foreignKey: 'medicineId' });

export { User, Medicine, Cart, CartItem };

