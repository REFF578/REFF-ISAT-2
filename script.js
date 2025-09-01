
        // ===== Utility & state =====
        const cart = []; // holds {name, price, qty}

        // Insert year in footer
        document.addEventListener('DOMContentLoaded', () => {
            const y = document.getElementById('year');
            if (y) y.textContent = new Date().getFullYear();
        });

        // ===== Function 1: validateForm() =====
        function validateForm(form) {
            const name = form.fullName.value.trim();
            const email = form.email.value.trim();
            const material = form.material.value;
            const qty = Number(form.qty.value);

            if (!name || !email) {
                alert('Please enter your full name and email.');
                return false;
            }
            if (!material) {
                alert('Please select a building material.');
                return false;
            }
            if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
                alert('Please enter a valid email address.');
                return false;
            }
            if (!Number.isInteger(qty) || qty < 1) {
                alert('Quantity must be at least 1.');
                return false;
            }
            return true;
        }

        // ===== Helper: parse "Name,Price" string =====
        function parseChoice(val) {
            const [name, priceStr] = val.split(',');
            return { name, price: Number(priceStr) };
        }

        // ===== Function 2: addItemToCart() =====
        function addItemToCart(name, price, qty = 1) {
            cart.push({ name, price, qty });
        }

        // ===== Function 3: calculateTotal() =====
        function calculateTotal(subtotal, discountRate) {
            const discount = subtotal * discountRate;
            return { discount, grand: subtotal - discount };
        }

        // ===== Function 4: renderCart() =====
        function renderCart() {
            const body = document.getElementById('summaryBody');
            const subtotalCell = document.getElementById('subtotalCell');
            const discountCell = document.getElementById('discountCell');
            const grandCell = document.getElementById('grandCell');

            body.innerHTML = '';
            let subtotal = 0;
            for (const item of cart) {
                const line = item.price * item.qty;
                subtotal += line;
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>${item.name}</td><td>R${item.price.toFixed(2)}</td><td>${item.qty}</td><td>R${line.toFixed(2)}</td>`;
                body.appendChild(tr);
            }

            const form = document.getElementById('builderForm');
            const discountRate = form ? Number(form.discount.value) : 0;
            const { discount, grand } = calculateTotal(subtotal, discountRate);

            subtotalCell.textContent = 'R' + subtotal.toFixed(2);
            discountCell.textContent = 'R' + discount.toFixed(2);
            grandCell.textContent = 'R' + grand.toFixed(2);
        }

        // ===== Event wiring =====
        document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('builderForm');
            if (!form) return;

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                cart.length = 0; // reset cart

                if (!validateForm(form)) return;

                // Main material
                if (form.material.value) {
                    const { name, price } = parseChoice(form.material.value);
                    addItemToCart(name, price, Number(form.qty.value));
                }

                // Extras
                const extras = [...form.querySelectorAll('input[name="extra"]:checked')];
                for (const ex of extras) {
                    const { name, price } = parseChoice(ex.value);
                    addItemToCart(name, price, Number(form.qty.value));
                }

                renderCart();

                // Alert + message
                alert('Order calculated! See your summary below.');
                const msg = document.getElementById('messages');
                msg.innerHTML = `<div class="notice">Thank you, <b>${form.fullName.value}</b>! Your order summary has been updated.</div>`;
            });
        });

  // Redirect if not logged in
  if (localStorage.getItem("loggedIn") !== "true") {
    alert("You must be logged in to place an order.");
    window.location.href = "login.html";
  }

  // Optional: logout function
  function logout() {
    localStorage.removeItem("loggedIn");
    alert("You have been logged out.");
    window.location.href = "login.html";
  }
