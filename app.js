// Redux Setup
const { createStore } = Redux;

// Load initial state from localStorage with debugging
const loadState = () => {
    try {
        const serializedState = localStorage.getItem('reduxState');
        console.log('Attempting to load state from localStorage:', serializedState); // Debug log
        if (serializedState === null) {
            console.log('No saved state found, using initial state.');
            return undefined;
        }
        return JSON.parse(serializedState);
    } catch (err) {
        console.error('Error loading state from localStorage:', err);
        return undefined; // Fallback to initial state
    }
};

const saveState = (state) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem('reduxState', serializedState);
        console.log('State saved to localStorage:', serializedState); // Debug log
    } catch (err) {
        console.error('Error saving state to localStorage:', err);
    }
};

// Initial State (or loaded from localStorage)
const persistedState = loadState();
const initialState = persistedState || {
    cart: [], // Array of items: { name, price, thumbnail, quantity }
};
console.log('Initial state after loading:', initialState); // Debug log

// Reducer
function cartReducer(state = initialState, action) {
    let newState;
    switch (action.type) {
        case 'ADD_TO_CART':
            const existingItem = state.cart.find(item => item.name === action.payload.name);
            if (existingItem) {
                newState = {
                    ...state,
                    cart: state.cart.map(item =>
                        item.name === action.payload.name ? { ...item, quantity: item.quantity + 1 } : item
                    )
                };
            } else {
                newState = {
                    ...state,
                    cart: [...state.cart, { ...action.payload, quantity: 1 }]
                };
            }
            return newState;
        case 'INCREASE_QUANTITY':
            newState = {
                ...state,
                cart: state.cart.map(item =>
                    item.name === action.payload ? { ...item, quantity: item.quantity + 1 } : item
                )
            };
            return newState;
        case 'DECREASE_QUANTITY':
            newState = {
                ...state,
                cart: state.cart.map(item =>
                    item.name === action.payload && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
                ).filter(item => item.quantity > 0)
            };
            return newState;
        case 'REMOVE_ITEM':
            if (confirm(`Are you sure you want to remove ${action.payload} from the cart?`)) {
                newState = {
                    ...state,
                    cart: state.cart.filter(item => item.name !== action.payload)
                };
                return newState;
            }
            return state;
        default:
            return state;
    }
}

// Create Store
const store = createStore(cartReducer, initialState);
store.subscribe(() => {
    const state = store.getState();
    saveState(state); // Save to localStorage on every change
    updateCartUI(state); // Update UI
    console.log('Store updated:', state); // Debug log for state changes
});

// Initial UI update after store creation
updateCartUI(store.getState()); // Force update on page load

// Function to update Cart UI
// Function to update Cart UI
function updateCartUI(state) {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    console.log('Updating UI with state:', state);  // Debug log for entire state
    if (document.getElementById('cart-count')) {
        document.getElementById('cart-count').textContent = totalItems;
    }
    if (document.getElementById('fixed-cart-count')) {
        document.getElementById('fixed-cart-count').textContent = totalItems;  // If using fixed cart
    }
    if (document.getElementById('total-items')) document.getElementById('total-items').textContent = totalItems;
    if (document.getElementById('total-cost')) document.getElementById('total-cost').textContent = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    if (document.getElementById('cart-items')) {
        const cartItemsDiv = document.getElementById('cart-items');
        cartItemsDiv.innerHTML = '';  // Clear existing
        state.cart.forEach(item => {
            console.log('Processing item for UI:', item);  // Debug log for each item
            if (!item.thumbnail) {
                console.error('Thumbnail missing for item:', item);  // Log if thumbnail is missing
            }
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item modern-cart-item';
            itemDiv.innerHTML = `
                <img src="${item.thumbnail || 'https://via.placeholder.com/150?text=No+Image'}" width="100" height="100" alt="${item.name}" class="cart-image">
                <span>${item.name} - $${item.price} x ${item.quantity}</span>
                <button onclick="store.dispatch({ type: 'INCREASE_QUANTITY', payload: '${item.name}' })">+</button>
                <button onclick="store.dispatch({ type: 'DECREASE_QUANTITY', payload: '${item.name}' })">-</button>
                <button onclick="store.dispatch({ type: 'REMOVE_ITEM', payload: '${item.name}' })">Delete</button>
            `;
            cartItemsDiv.appendChild(itemDiv);
        });
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            try {
                const product = JSON.parse(button.dataset.product);
                store.dispatch({ type: 'ADD_TO_CART', payload: product });
                button.disabled = true;
                alert(`Added ${product.name} to cart!`);
            } catch (error) {
                console.error('Error adding to cart:', error);
                alert('There was an error adding the item to your cart.');
            }
        });
    });

    if (document.getElementById('continue-shopping')) {
        document.getElementById('continue-shopping').addEventListener('click', () => {
            window.location.href = 'products.html';
        });
    }

    if (document.getElementById('checkout')) {
        document.getElementById('checkout').addEventListener('click', () => {
            alert('Checkout is coming soon!');
        });
    }
});