const BASE_URL = 'https://fakestoreapi.com';

// Трансформация данных из FakeStore в наш формат
const transformProduct = (product) => ({
  id: product.id,
  name: product.title,
  price: Math.round(product.price * 1000), // Конвертируем в ¥ (примерно)
  originalPrice: product.price,
  image: product.image,
  category: product.category,
  description: product.description,
  year: 1980 + (product.id % 20), // Генерируем год от 1980 до 1999
  rating: product.rating
});

// Получить все товары
export const fetchProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    const data = await response.json();
    return data.map(transformProduct);
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};

// Получить товар по ID
export const fetchProductById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    const data = await response.json();
    return transformProduct(data);
  } catch (error) {
    console.error('API Error:', error);
    return null;
  }
};

// Получить категории
export const fetchCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};

// Получить товары по категории
export const fetchProductsByCategory = async (category) => {
  try {
    const response = await fetch(`${BASE_URL}/products/category/${category}`);
    if (!response.ok) throw new Error('Failed to fetch products by category');
    const data = await response.json();
    return data.map(transformProduct);
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};

// Аутентификация через FakeStore API
export const loginUser = async (username, password) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    });
    
    if (!response.ok) throw new Error('Invalid credentials');
    const data = await response.json();
    
    // Для админа используем специальную проверку
    const isAdmin = username === 'admin' && password === 'admin123';
    
    return {
      success: true,
      token: data.token,
      user: {
        id: Date.now(),
        username: username,
        email: `${username}@archive.com`,
        role: isAdmin ? 'admin' : 'user',
        name: username.split('@')[0]
      }
    };
  } catch (error) {
    console.error('Login error:', error);
    throw new Error('Login failed. Try: johnd or admin');
  }
};

// Регистрация (имитируем, т.к. у FakeStore нет регистрации)
export const registerUser = async (username, email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username && email && password.length >= 4) {
        resolve({
          success: true,
          user: { username, email, id: Date.now() }
        });
      } else {
        reject(new Error('Registration failed'));
      }
    }, 800);
  });
};

// Создать заказ (имитируем отправку на API)
export const createOrder = async (orderData) => {
  try {
    const response = await fetch(`${BASE_URL}/carts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: orderData.userId || 1,
        date: new Date().toISOString().split('T')[0],
        products: orderData.products.map(p => ({
          productId: p.id,
          quantity: p.qty
        }))
      }),
    });
    
    if (!response.ok) throw new Error('Failed to create order');
    const data = await response.json();
    return { success: true, orderId: data.id };
  } catch (error) {
    console.error('Order creation error:', error);
    // Fallback: сохраняем в localStorage
    const orders = JSON.parse(localStorage.getItem('archive_orders') || '[]');
    const newOrder = {
      id: Date.now(),
      ...orderData,
      date: new Date().toISOString()
    };
    orders.push(newOrder);
    localStorage.setItem('archive_orders', JSON.stringify(orders));
    return { success: true, orderId: newOrder.id };
  }
};