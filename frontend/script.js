// 🔥 MASTER DASHBOARD FUNCTION
async function loadDashboard() {
    const id = document.getElementById("mainCustomer").value;

    if (!id) return; // 🔥 prevent empty selection crash

    // 🔥 SYNC ALL DROPDOWNS
    document.getElementById("historyCustomer").value = id;
    document.getElementById("customerSelect").value = id;

    const res = await fetch(`http://localhost:3000/customer/${id}`);
    const data = await res.json();

    document.getElementById("customerInfo").innerText =
        `Name: ${data[0].name}, Total Spent: ₹${data[0].total_spent}`;

    await loadOrders(id);
}

// 🔥 ADD CUSTOMER
async function addCustomer() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    await fetch("http://localhost:3000/customer", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email })
    });

    alert("Customer Added!");

    // 🔥 clear inputs
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";

    loadData();
    loadHistoryCustomers();
}

// 🔥 PLACE ORDER
async function placeOrder() {
    const customer_id = document.getElementById("customerSelect").value;
    const product_id = document.getElementById("productSelect").value;
    const quantity = document.getElementById("qty").value;

    if (!customer_id || !product_id || !quantity) {
        alert("Please select customer, product and enter quantity");
        return;
    }

    await fetch("http://localhost:3000/customer/order", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ customer_id, product_id, quantity })
    });

    alert("Order Placed!");

    document.getElementById("qty").value = "";

    loadDashboard(); // 🔥 auto update
}

// 🔥 LOAD DROPDOWNS
async function loadData() {
    const custRes = await fetch("http://localhost:3000/customer");
    const customers = await custRes.json();

    const custSelect = document.getElementById("customerSelect");
    const mainSelect = document.getElementById("mainCustomer");

    custSelect.innerHTML = `<option value="" disabled selected>Select Customer</option>`;
    mainSelect.innerHTML = `<option value="" disabled selected>Select Customer</option>`;

    customers.forEach(c => {
        custSelect.innerHTML += `<option value="${c.customer_id}">${c.name}</option>`;
        mainSelect.innerHTML += `<option value="${c.customer_id}">${c.name}</option>`;
    });

    const prodRes = await fetch("http://localhost:3000/customer/products");
    const products = await prodRes.json();

    const prodSelect = document.getElementById("productSelect");
    prodSelect.innerHTML = `<option value="" disabled selected>Select Product</option>`;

    products.forEach(p => {
        prodSelect.innerHTML += `<option value="${p.product_id}">${p.name}</option>`;
    });
}

// 🔥 HISTORY DROPDOWN
async function loadHistoryCustomers() {
    const res = await fetch("http://localhost:3000/customer");
    const customers = await res.json();

    const select = document.getElementById("historyCustomer");
    select.innerHTML = `<option value="" disabled selected>Select Customer</option>`;

    customers.forEach(c => {
        select.innerHTML += `<option value="${c.customer_id}">${c.name}</option>`;
    });
}

// 🔥 LOAD ORDERS
async function loadOrders(customId = null) {
    const id = customId || document.getElementById("historyCustomer").value;

    if (!id) return;

    const res = await fetch(`http://localhost:3000/customer/orders/${id}`);
    const data = await res.json();

    const tbody = document.querySelector("#orderTable tbody");
    tbody.innerHTML = "";

    let totalSum = 0;

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7">No orders found</td></tr>`;
    }

    data.forEach(order => {
        totalSum += Number(order.total);

        tbody.innerHTML += `
            <tr class="${order.total > 20000 ? 'highlight' : ''}">
                <td>${order.order_id}</td>
                <td>${order.product}</td>
                <td>${order.quantity}</td>
                <td>₹${order.price}</td>
                <td><b>₹${order.total}</b></td>
                <td>${new Date(order.order_date).toLocaleDateString()}</td>
                <td><button onclick="deleteOrder(${order.order_id})">Delete</button></td>
            </tr>
        `;
    });

    document.getElementById("totalSpent").innerText = `Total Spent: ₹${totalSum}`;
}

// 🔥 DELETE ORDER
async function deleteOrder(id) {
    await fetch(`http://localhost:3000/customer/order/${id}`, {
        method: "DELETE"
    });

    alert("Order deleted");

    loadDashboard();
}

// 🔥 INITIAL LOAD
loadData();
loadHistoryCustomers();