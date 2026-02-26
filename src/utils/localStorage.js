// Safe localStorage utilities with error handling

export const storage = {
  /**
   * Get an item from localStorage with JSON parsing
   * @param {string} key - The key to retrieve
   * @param {any} defaultValue - Default value if key not found or parsing fails
   * @returns {any} - Parsed value or default value
   */
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  },

  /**
   * Set an item in localStorage with JSON stringification
   * @param {string} key - The key to set
   * @param {any} value - The value to store (will be JSON stringified)
   * @returns {boolean} - Success status
   */
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
      return false;
    }
  },

  /**
   * Remove an item from localStorage
   * @param {string} key - The key to remove
   * @returns {boolean} - Success status
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
      return false;
    }
  },

  /**
   * Clear all items from localStorage
   * @returns {boolean} - Success status
   */
  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  },

  /**
   * Check if a key exists in localStorage
   * @param {string} key - The key to check
   * @returns {boolean} - True if key exists
   */
  has(key) {
    return localStorage.getItem(key) !== null;
  },
};

// Specific storage keys for the app
export const STORAGE_KEYS = {
  USER: 'shopzone_user',
  CART: 'shopzone_cart',
  USER_PROFILE: 'userProfile',
  USER_ORDERS: 'userOrders',
  WISHLIST: 'shopzone_wishlist',
};

// User profile management
export const userProfileStorage = {
  save(profileData) {
    return storage.set(STORAGE_KEYS.USER_PROFILE, profileData);
  },

  get() {
    return storage.get(STORAGE_KEYS.USER_PROFILE, {});
  },

  update(updates) {
    const current = this.get();
    const updated = { ...current, ...updates };
    return this.save(updated);
  },

  clear() {
    return storage.remove(STORAGE_KEYS.USER_PROFILE);
  },
};

// Order history management
export const orderStorage = {
  save(orders) {
    return storage.set(STORAGE_KEYS.USER_ORDERS, orders);
  },

  get() {
    return storage.get(STORAGE_KEYS.USER_ORDERS, []);
  },

  add(order) {
    const current = this.get();
    const updated = [order, ...current];
    this.save(updated);
    return updated;
  },

  update(orderId, updates) {
    const current = this.get();
    const updated = current.map(order =>
      order.id === orderId ? { ...order, ...updates } : order
    );
    this.save(updated);
    return updated;
  },

  getById(orderId) {
    const orders = this.get();
    return orders.find(o => o.id === orderId);
  },

  clear() {
    return storage.remove(STORAGE_KEYS.USER_ORDERS);
  },
};

// Wishlist management
export const wishlistStorage = {
  save(wishlist) {
    return storage.set(STORAGE_KEYS.WISHLIST, wishlist);
  },

  get() {
    return storage.get(STORAGE_KEYS.WISHLIST, []);
  },

  add(productId) {
    const current = this.get();
    if (!current.includes(productId)) {
      const updated = [...current, productId];
      this.save(updated);
    }
    return this.get();
  },

  remove(productId) {
    const current = this.get();
    const updated = current.filter(id => id !== productId);
    this.save(updated);
    return updated;
  },

  toggle(productId) {
    const current = this.get();
    if (current.includes(productId)) {
      return this.remove(productId);
    } else {
      return this.add(productId);
    }
  },

  has(productId) {
    const current = this.get();
    return current.includes(productId);
  },

  clear() {
    return storage.remove(STORAGE_KEYS.WISHLIST);
  },
};
