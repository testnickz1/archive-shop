// Mock API для админ-панели и товаров

// База данных товаров
let products = [
  {
    id: 1,
    name: "Vintage Denim Jacket",
    year: 1993,
    price: 8900,
    image: "https://placehold.co/400x500/eee/333?text=Denim+Jacket",
    category: "outerwear",
    description: "Classic 90s denim jacket, oversized fit",
    stock: 5
  },
  {
    id: 2,
    name: "Retro Graphic T-Shirt",
    year: 1987,
    price: 2900,
    image: "https://placehold.co/400x500/eee/333?text=Graphic+Tee",
    category: "tops",
    description: "Vintage band tee, faded print",
    stock: 12
  },
  {
    id: 3,
    name: "Wide Leg Wool Pants",
    year: 1995,
    price: 7500,
    image: "https://placehold.co/400x500/eee/333?text=Wool+Pants",
    category: "bottoms",
    description: "High waist wide leg trousers",
    stock: 3
  },
  {
    id: 4,
    name: "Leather Bomber Jacket",
    year: 1990,
    price: 14900,
    image: "https://placehold.co/400x500/eee/333?text=Bomber",
    category: "outerwear",
    description: "Genuine leather, classic bomber style",
    stock: 2
  },
  {
    id: 5,
    name: "Patchwork Sweater",
    year: 1989,
    price: 5400,
    image: "https://placehold.co/400x500/eee/333?text=Sweater",
    category: "knits",
    description: "Colorful patchwork design",
    stock: 7
  },
  {
    id: 6,
    name: "Cropped Cardigan",
    year: 1994,
    price: 6200,
    image: "https://placehold.co/400x500/eee/333?text=Cardigan",
    category: "knits",
    description: "Vintage knit cardigan",
    stock: 4
  },
  {
    id: 7,
    name: "Pleated Skirt",
    year: 1992,
    price: 4800,
    image: "https://placehold.co/400x500/eee/333?text=Skirt",
    category: "bottoms",
    description: "Midi length pleated skirt",
    stock: 8
  },
  {
    id: 8,
    name: "Silk Scarf",
    year: 1988,
    price: 3200,
    image: "https://placehold.co/400x500/eee/333?text=Scarf",
    category: "accessories",
    description: "Vintage silk scarf",
    stock: 15
  }
];

// Пользователи
let users = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    email: "admin@archive.com",
    role: "admin",
    name: "Admin"
  },
  {
    id: 2,
    username: "user",
    password: "user123",
    email: "user@archive.com",
    role: "user",
    name: "John"
  }
];

// Заказы
let orders = [];

// ============ API Методы ============

// Получить все товары
export const fetchProducts = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...products]);
    }, 500);
  });
};

// Получить товар по ID
export const fetchProductById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find(p => p.id === id);
      if (product) {
        resolve({ ...product });
      } else {
        reject(new Error('Product not found'));
      }
    }, 300);
  });
};

// Добавить новый товар (админ)
export const addProduct = async (productData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newProduct = {
        id: products.length + 1,
        ...productData,
        year: productData.year || new Date().getFullYear(),
        image: productData.image || "https://placehold.co/400x500/eee/333?text=New+Item"
      };
      products.push(newProduct);
      resolve(newProduct);
    }, 500);
  });
};

// Обновить товар (админ)
export const updateProduct = async (id, productData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = products.findIndex(p => p.id === id);
      if (index !== -1) {
        products[index] = { ...products[index], ...productData };
        resolve(products[index]);
      } else {
        reject(new Error('Product not found'));
      }
    }, 500);
  });
};

// Удалить товар (админ)
export const deleteProduct = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = products.findIndex(p => p.id === id);
      if (index !== -1) {
        products.splice(index, 1);
        resolve({ success: true });
      } else {
        reject(new Error('Product not found'));
      }
    }, 500);
  });
};

// Логин
export const loginUser = async (username, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.username === username && u.password === password);
      if (user) {
        const token = `mock-token-${Date.now()}`;
        resolve({
          success: true,
          token: token,
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
            name: user.name
          }
        });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 800);
  });
};

// Регистрация
export const registerUser = async (username, email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const existingUser = users.find(u => u.username === username);
      if (existingUser) {
        reject(new Error('Username already exists'));
        return;
      }
      
      const newUser = {
        id: users.length + 1,
        username,
        password,
        email,
        role: "user",
        name: username
      };
      users.push(newUser);
      
      resolve({
        success: true,
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
          role: newUser.role,
          name: newUser.name
        }
      });
    }, 800);
  });
};

// Создать заказ
export const createOrder = async (orderData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newOrder = {
        id: orders.length + 1,
        ...orderData,
        date: new Date().toISOString(),
        status: "pending"
      };
      orders.push(newOrder);
      resolve({ success: true, orderId: newOrder.id });
    }, 1000);
  });
};

// Получить все заказы (админ)
export const fetchOrders = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...orders]);
    }, 500);
  });
};

// Получить статистику для админ-панели
export const fetchStats = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const totalProducts = products.length;
      const totalOrders = orders.length;
      const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
      const categories = [...new Set(products.map(p => p.category))];
      
      resolve({
        totalProducts,
        totalOrders,
        totalRevenue,
        categoriesCount: categories.length,
        lowStock: products.filter(p => p.stock < 5).length
      });
    }, 300);
  });
};