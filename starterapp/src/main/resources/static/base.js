const API = 'http://localhost:8080/todos';

async function fetchItems() {
    try {
        const response = await fetch(API);
        const data = await response.json();
        const list = document.getElementById('shoppingList');

        // Update Stats
        const pending = data.filter(i => !i.completed).length;
        document.getElementById('stats').innerText = `${pending} items left to buy`;

        list.innerHTML = data.map(item => `
            <div class="shopping-item ${item.completed ? 'completed' : ''}">
                <input type="checkbox" ${item.completed ? 'checked' : ''} 
                       onchange="toggleItem(${item.id}, ${item.completed})">
                <div class="item-info">
                    <strong>${item.title}</strong>
                    <small>${item.description || 'No notes'}</small>
                </div>
                <button class="delete-btn" onclick="deleteItem(${item.id})">🗑️</button>
            </div>
        `).join('');
    } catch (err) { console.error("Error:", err); }
}

async function addItem() {
    const name = document.getElementById('itemName').value;
    const quant = document.getElementById('itemQuantity').value;
    const cat = document.getElementById('itemCategory').value;

    if (!name) return alert("Product name is required!");

    await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: name,
            description: `${quant} | ${cat}`,
            completed: false
        })
    });

    document.getElementById('itemName').value = '';
    document.getElementById('itemQuantity').value = '';
    fetchItems();
}

async function toggleItem(id, currentStatus) {
    const response = await fetch(`${API}/${id}`);
    const item = await response.json();

    await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: item.title,
            description: item.description,
            completed: !currentStatus
        })
    });
    fetchItems();
}

async function deleteItem(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchItems();
}

fetchItems();