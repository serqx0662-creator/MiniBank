let clients = [
    { name: "Arina", balance: 5000 },
    { name: "Daniil", balance: 1200 },
    { name: "Nina", balance: 8900 },
    { name: "Maksim", balance: 300 },
    { name: "Lera", balance: 4500 }
];

let history = [];


function findClient(name) {
    return clients.find(c => c.name === name);
}

function renderClients() {
    const ul = document.getElementById("clientsList");
    ul.innerHTML = "";

    for (let c of clients) {
        const li = document.createElement("li");
        li.textContent = `${c.name}: ${c.balance} ₽`;
        ul.appendChild(li);
    }

    updateSelectors();
}

function updateSelectors() {
    const ids = ["opClient", "fromClient", "toClient", "deleteClient"];

    for (let id of ids) {
        const select = document.getElementById(id);
        select.innerHTML = "";
        clients.forEach(c => {
            const opt = document.createElement("option");
            opt.textContent = c.name;
            select.appendChild(opt);
        });
    }
}

function renderHistory() {
    const ul = document.getElementById("history");
    ul.innerHTML = "";

    for (let h of history) {
        const li = document.createElement("li");
        li.textContent = h;
        ul.appendChild(li);
    }
}

function log(text) {
    history.unshift(`${new Date().toLocaleString()} — ${text}`);
    renderHistory();
}

document.getElementById("createForm").addEventListener("submit", e => {
    e.preventDefault();

    const name = newName.value.trim();
    const balance = Number(newBalance.value);

    if (!name) return alert("Введите имя!");

    if (clients.some(c => c.name.toLowerCase() === name.toLowerCase()))
        return alert("Такой клиент уже есть");

    clients.push({ name, balance });
    log(`Создан клиент ${name} (баланс ${balance})`);

    renderClients();
});

document.getElementById("btnDeposit").addEventListener("click", () => {
    const client = findClient(opClient.value);
    const amount = Number(opAmount.value);

    if (amount <= 0) return alert("Некорректная сумма!");

    client.balance += amount;
    log(`Пополнение: ${client.name} +${amount}`);

    renderClients();
});

document.getElementById("btnWithdraw").addEventListener("click", () => {
    const client = findClient(opClient.value);
    const amount = Number(opAmount.value);

    if (amount <= 0) return alert("Некорректная сумма!");
    if (client.balance < amount) return alert("Недостаточно средств!");

    client.balance -= amount;
    log(`Снятие: ${client.name} -${amount}`);

    renderClients();
});

document.getElementById("btnTransfer").addEventListener("click", () => {
    const from = findClient(fromClient.value);
    const to = findClient(toClient.value);
    const amount = Number(transferAmount.value);

    if (from === to) return alert("Выберите разных клиентов");
    if (amount <= 0) return alert("Некорректная сумма!");
    if (from.balance < amount) return alert("Недостаточно средств!");

    from.balance -= amount;
    to.balance += amount;

    log(`Перевод: ${from.name} → ${to.name} на ${amount}`);

    renderClients();
});

document.getElementById("btnDelete").addEventListener("click", () => {
    const name = deleteClient.value;

    clients = clients.filter(c => c.name !== name);
    log(`Удалён клиент ${name}`);

    renderClients();
});

renderClients();
renderHistory();
