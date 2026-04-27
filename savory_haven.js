      const categories = [
            { id: 'appetizers', name: 'Appetizers', description: 'Start your meal with our delightful starters' },
            { id: 'mains', name: 'Main Courses', description: 'Savor our signature dishes' },
            { id: 'sides', name: 'Sides', description: 'Perfect complements to your meal' },
            { id: 'desserts', name: 'Desserts', description: 'Sweet endings to remember' },
            { id: 'beverages', name: 'Beverages', description: 'Refresh yourself with our drink selection' }
        ];

        const menuItems = [
            { id: 'main-001', category: 'mains', name: 'Grilled Salmon Fillet', description: 'Fresh Atlantic salmon with lemon butter sauce, served with seasonal vegetables', price: 24.99, prepTime: 25, imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80', vegetarian: false, spicy: false },
            { id: 'main-004', category: 'mains', name: 'Spicy Thai Beef Curry', description: 'Tender beef in a rich red curry sauce with coconut milk, Thai basil, and fresh chilies', price: 21.99, prepTime: 20, imageUrl: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80', vegetarian: false, spicy: true },
            { id: 'main-005', category: 'mains', name: 'Vegetarian Pasta Primavera', description: 'Fresh pasta with seasonal vegetables, garlic, olive oil, and a touch of cream', price: 16.99, prepTime: 18, imageUrl: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80', vegetarian: true, spicy: false },
            { id: 'app-002', category: 'appetizers', name: 'Garlic Shrimp Skewers', description: 'Succulent shrimp marinated in garlic, lemon, and herbs, grilled to perfection', price: 12.99, prepTime: 15, imageUrl: 'https://media.istockphoto.com/id/815042540/photo/shrimp-skewers.webp?s=1024x1024&w=is&k=20&c=QAOI1qO8cuuOMQixTtDy2FD6JNo1wZty0rw-gSLVqyk=', vegetarian: false, spicy: true },
            { id: 'app-003', category: 'appetizers', name: 'Spinach & Cheese Dip', description: 'Creamy blend of spinach, three cheeses, and herbs served with warm bread', price: 9.99, prepTime: 12, imageUrl: 'https://media.istockphoto.com/id/1182679015/photo/baked-artichoke-and-asiago-cheese-dip-with-crispy-pita-chips.webp?s=1024x1024&w=is&k=20&c=QuZqH0-2d75dAMXySexjpnAz0an3gku940kNv4VhMrw=', vegetarian: true, spicy: false },
            { id: 'side-001', category: 'sides', name: 'Truffle Fries', description: 'Hand-cut fries tossed with truffle oil, sea salt, and fresh parsley', price: 7.99, prepTime: 12, imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80', vegetarian: true, spicy: false },
            { id: 'side-002', category: 'sides', name: 'Roasted Garlic Vegetables', description: 'Seasonal vegetables roasted with garlic, herbs, and olive oil', price: 6.99, prepTime: 15, imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80', vegetarian: true, spicy: false },
            { id: 'side-003', category: 'sides', name: 'Creamy Mashed Potatoes', description: 'Smooth mashed potatoes with butter, cream, and a hint of garlic', price: 5.99, prepTime: 10, imageUrl: 'https://images.unsplash.com/photo-1707616954324-99c89a78a20d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', vegetarian: true, spicy: false },
            { id: 'dessert-001', category: 'desserts', name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a molten center, served with vanilla ice cream', price: 8.99, prepTime: 12, imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80', vegetarian: true, spicy: false },
            { id: 'dessert-002', category: 'desserts', name: 'Strawberry Cheesecake', description: 'Creamy New York-style cheesecake topped with fresh strawberries and berry coulis', price: 7.99, prepTime: 5, imageUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80', vegetarian: true, spicy: false },
            { id: 'dessert-003', category: 'desserts', name: 'Tiramisu', description: 'Classic Italian dessert with layers of espresso-soaked ladyfingers and mascarpone cream', price: 7.99, prepTime: 5, imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80', vegetarian: true, spicy: false },
            { id: 'beverage-001', category: 'beverages', name: 'Fresh Lemonade', description: 'Freshly squeezed lemon juice with sparkling water and a touch of honey', price: 4.99, prepTime: 5, imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800&q=80', vegetarian: true, spicy: false },
            { id: 'beverage-002', category: 'beverages', name: 'Iced Tea', description: 'Refreshing brewed iced tea served with lemon and ice', price: 3.99, prepTime: 3, imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80', vegetarian: true, spicy: false },
            { id: 'beverage-003', category: 'beverages', name: 'Espresso', description: 'Rich, bold espresso shot made from premium coffee beans', price: 3.99, prepTime: 3, imageUrl: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=80', vegetarian: true, spicy: false },
            { id: 'beverage-004', category: 'beverages', name: 'Smoothie Bowl', description: 'Blended fruits topped with granola, coconut, and fresh berries', price: 9.99, prepTime: 8, imageUrl: 'https://images.unsplash.com/photo-1621797350487-c8996f886ab1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', vegetarian: true, spicy: false }
        ];

        // State
        let cart = [];
        let orders = JSON.parse(localStorage.getItem('savory-haven-orders') || '[]');
        let activeCategory = 'appetizers';

        
        // Status config for orders
        const statusConfig = {
            pending: { label: 'Pending', icon: '<i class="ph ph-hourglass-high"></i>', progress: 20 },
            preparing: { label: 'Preparing', icon: '<i class="ph ph-cooking-pot"></i>', progress: 40 },
            ready: { label: 'Ready', icon: '<i class="ph ph-check-circle"></i>', progress: 60 },
            'on-way': { label: 'On the Way', icon: '<i class="ph ph-car"></i>', progress: 80 },
            delivered: { label: 'Delivered', icon: '<i class="ph ph-confetti"></i>', progress: 100 }
        };

        

        // DOM Elements
        const loadingScreen = document.getElementById('loadingScreen');
        const homePage = document.getElementById('homePage');
        const menuPage = document.getElementById('menuPage');
        const overlay = document.getElementById('overlay');
        const cartSidebar = document.getElementById('cartSidebar');
        const ordersSidebar = document.getElementById('ordersSidebar');
        const toast = document.getElementById('toast');
        const gamePage = document.getElementById('gamePage');
        // Initialize
        function init() {
            setTimeout(() => loadingScreen.classList.add('hidden'), 800);
            renderCategories();
            renderMenu();
            updateCartUI();
            updateOrdersUI();
            startOrderSimulation();
            initTicTacToe();
        }

        // Page Navigation
        function showHome() {
            homePage.classList.remove('hidden');
            menuPage.classList.remove('active');
            if (gamePage) {
                gamePage.classList.remove('active');
            }
            window.scrollTo(0, 0);
        }

        function showMenu() {
            homePage.classList.add('hidden');
            menuPage.classList.add('active');
            if (gamePage) {
                gamePage.classList.remove('active');
            }
            window.scrollTo(0, 0);
        }
        
        function scrollToContact() {
            showHome();
            setTimeout(() => {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
        
        // Tic Tac Toe State
        let board = Array(9).fill(null);
        let isXNext = true;
        let scores = { X: 0, O: 0, draws: 0 };
        function showGame() {
            homePage.classList.add('hidden');
            menuPage.classList.remove('active');
            if (gamePage) {
                gamePage.classList.add('active');
            }
            window.scrollTo(0, 0);
        }

        // Render Categories
        function renderCategories() {
            document.getElementById('categoryTabs').innerHTML = categories.map(cat => `
            <button class="category-tab ${cat.id === activeCategory ? 'active' : ''}" 
            onclick="setCategory('${cat.id}')">
          ${cat.name}
        </button>
      `).join('');
        }

        function setCategory(catId) {
            activeCategory = catId;
            renderCategories();
            renderMenu();
        }

        // Render Menu
        function renderMenu() {
            const filtered = menuItems.filter(item => item.category === activeCategory);

            document.getElementById('menuGrid').innerHTML = filtered.map(item => `
        <article class="menu-card animate-fade-in">
          <div class="menu-card-image">
            <img src="${item.imageUrl}" alt="${item.name}">
          </div>
          <div class="menu-card-content">
            <div class="badges">
              ${item.vegetarian ? '<span class="badge vegetarian"><i class="ph ph-plant"></i> Vegetarian</span>' : ''}
              ${item.spicy ? '<span class="badge spicy"><i class="ph ph-pepper"></i> Spicy</span>' : ''}
            </div>
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="menu-card-footer">
              <div class="price-info">
                <span class="price">$${item.price.toFixed(2)}</span>
                <span class="prep-time"><i class="ph ph-timer"></i> ${item.prepTime} min</span>
              </div>
              <button class="add-btn" onclick="addToCart('${item.id}')">+</button>
            </div>
          </div>
        </article>
      `).join('');
        }

        // Sidebar Controls
        function toggleCart() {
            cartSidebar.classList.toggle('open');
            ordersSidebar.classList.remove('open');
            overlay.classList.toggle('active', cartSidebar.classList.contains('open'));
        }

        function toggleOrders() {
            ordersSidebar.classList.toggle('open');
            cartSidebar.classList.remove('open');
            overlay.classList.toggle('active', ordersSidebar.classList.contains('open'));
        }

        function closeAllSidebars() {
            cartSidebar.classList.remove('open');
            ordersSidebar.classList.remove('open');
            overlay.classList.remove('active');
        }

        // Cart Functions
        function addToCart(itemId) {
            const item = menuItems.find(i => i.id === itemId);
            const existing = cart.find(c => c.id === itemId);

            if (existing) {
                existing.quantity++;
            } else {
                cart.push({ ...item, quantity: 1 });
            }

            updateCartUI();
            showToast(`${item.name} added to cart!`);
        }

        function removeFromCart(itemId) {
            cart = cart.filter(item => item.id !== itemId);
            updateCartUI();
        }

        function updateQuantity(itemId, change) {
            const item = cart.find(c => c.id === itemId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(itemId);
                } else {
                    updateCartUI();
                }
            }
        }

        function updateCartUI() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            const cartCountEl = document.getElementById('cartCount');
            cartCountEl.textContent = totalItems;
            cartCountEl.style.display = totalItems > 0 ? 'flex' : 'none';

            if (cart.length === 0) {
                document.getElementById('cartItems').innerHTML = `
          <div class="empty-state">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p>Your cart is empty</p>
            <p style="font-size: 0.85rem;">Add some delicious items from the menu!</p>
          </div>
        `;
                document.getElementById('cartFooter').innerHTML = '';
            } else {
                document.getElementById('cartItems').innerHTML = cart.map(item => `
          <div class="cart-item">
            <div class="cart-item-image">
              <img src="${item.imageUrl}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
              <h4>${item.name}</h4>
              <span class="price">$${item.price.toFixed(2)}</span>
              <div class="cart-item-actions">
                <div class="quantity-controls">
                  <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">−</button>
                  <span>${item.quantity}</span>
                  <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
              </div>
            </div>
          </div>
        `).join('');

                document.getElementById('cartFooter').innerHTML = `
          <div class="cart-total">
            <span>Total</span>
            <span class="price">$${totalPrice.toFixed(2)}</span>
          </div>
          <button class="btn btn-primary" style="width: 100%;" onclick="placeOrder()">
            Place Order
          </button>
        `;
            }
        }

        function placeOrder() {
            if (cart.length === 0) return;

            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const maxPrepTime = Math.max(...cart.map(item => item.prepTime));

            const order = {
                id: `ORD-${Date.now()}`,
                items: [...cart],
                status: 'pending',
                totalPrice,
                estimatedTime: maxPrepTime,
                createdAt: new Date().toISOString()
            };

            orders.unshift(order);
            localStorage.setItem('savory-haven-orders', JSON.stringify(orders));
            cart = [];

            updateCartUI();
            updateOrdersUI();
            closeAllSidebars();

            setTimeout(() => {
                toggleOrders();
            }, 300);

            showToast('Order placed successfully! <i class="ph ph-confetti"></i>');
        }

        // Orders Functions
        function updateOrdersUI() {
            const activeOrders = orders.filter(o => o.status !== 'delivered');
            const ordersCountEl = document.getElementById('ordersCount');
            ordersCountEl.textContent = activeOrders.length;
            ordersCountEl.style.display = activeOrders.length > 0 ? 'flex' : 'none';

            if (orders.length === 0) {
                document.getElementById('ordersContent').innerHTML = `
          <div class="empty-state">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p>No orders yet</p>
            <p style="font-size: 0.85rem;">Your order history will appear here</p>
          </div>
        `;
            } else {
                document.getElementById('ordersContent').innerHTML = orders.map(order => {
                    const config = statusConfig[order.status];
                    return `
            <div class="order-card">
              <div class="order-header">
                <span class="order-id">${order.id}</span>
                <span class="order-status ${order.status}">
                  ${config.icon} ${config.label}
                </span>
              </div>
              <div class="order-progress">
                <div class="order-progress-bar" style="width: ${config.progress}%"></div>
              </div>
              <div class="order-items">
                ${order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
              </div>
              <div class="order-total">Total: $${order.totalPrice.toFixed(2)}</div>
            </div>
          `;
                }).join('');
            }
        }

        function startOrderSimulation() {
            setInterval(() => {
                let updated = false;
                orders = orders.map(order => {
                    if (order.status === 'pending') { updated = true; return { ...order, status: 'preparing' }; }
                    if (order.status === 'preparing') { updated = true; return { ...order, status: 'ready' }; }
                    if (order.status === 'ready') { updated = true; return { ...order, status: 'on-way' }; }
                    if (order.status === 'on-way') { updated = true; return { ...order, status: 'delivered' }; }
                    return order;
                });
                if (updated) {
                    localStorage.setItem('savory-haven-orders', JSON.stringify(orders));
                    updateOrdersUI();
                }
            }, 8000);
        }

        function showToast(message) {
            toast.innerHTML = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        // Initialize on load
        init();
        // Tic Tac Toe
        function initTicTacToe() {
            const boardEl = document.getElementById('game-board');
            boardEl.innerHTML = '';
            for (let i = 0; i < 9; i++) {
                const cell = document.createElement('button');
                cell.className = 'game-cell';
                cell.onclick = () => handleCellClick(i);
                boardEl.appendChild(cell);
            }
            updateGameUI();
        }

        function handleCellClick(index) {
            if (board[index] || calculateWinner()) return;
            board[index] = isXNext ? 'X' : 'O';
            isXNext = !isXNext;

            const winner = calculateWinner();
            if (winner) {
                scores[winner]++;
            } else if (board.every(cell => cell !== null)) {
                scores.draws++;
            }
            updateGameUI();
        }

        function calculateWinner() {
            const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
            for (const [a, b, c] of lines) {
                if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
            }
            return null;
        }

        function updateGameUI() {
            const cells = document.querySelectorAll('.game-cell');
            cells.forEach((cell, i) => {
                cell.textContent = board[i] || '';
                cell.className = 'game-cell' + (board[i] ? ` ${board[i].toLowerCase()} taken` : '');
            });

            const winner = calculateWinner();
            const isDraw = !winner && board.every(cell => cell !== null);
            const status = winner ? `Player ${winner} wins! <i class="ph ph-confetti"></i>` : isDraw ? "It's a draw!" : `Player ${isXNext ? 'X' : 'O'}'s turn`;

            document.getElementById('game-status').innerHTML = status;
            document.getElementById('x-wins').textContent = `${scores.X} wins`;
            document.getElementById('o-wins').textContent = `${scores.O} wins`;
            document.getElementById('draws').textContent = scores.draws;
        }

        function resetGame() {
            board = Array(9).fill(null);
            isXNext = true;
            updateGameUI();
        }

        function resetScores() {
            scores = { X: 0, O: 0, draws: 0 };
            resetGame();
        }

        // Lazy load Spline 3D model
        const splineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const script = document.createElement('script');
                    script.type = 'module';
                    script.src = 'https://unpkg.com/@splinetool/viewer@1.12.27/build/spline-viewer.js';
                    document.body.appendChild(script);
                    splineObserver.disconnect();
                }
            });
        }, { rootMargin: "200px" });
        
        const splineContainer = document.querySelector('.spline');
        if (splineContainer) {
            splineObserver.observe(splineContainer);
        }