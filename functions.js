// 1. list — returns HTML string of <li> items
function list(clients) {
  return clients.map((client, index) => `
    <li class="list-group-item d-flex justify-content-between" data-index="${index}">
      ${client.name}
      <strong>$ ${client.balance}</strong>
    </li>
  `).join("");
}

// 2. order — returns clients sorted by a given property
function order(clients, property) {
  return clients.sort((a, b) => {
    if (a[property] > b[property]) return 1;
    if (a[property] < b[property]) return -1;
    return 0;
  }); 
}

// 3. total — returns the sum of all balances
function total(clients) {
  return clients.reduce((sum, client) => sum + client.balance, 0);
}

// 4. info — returns the client object matching the given index
function info(index) {
  return clients.find(client => client.index === index);
}

// 5. search — returns clients whose name includes the query
function search(query) {
  return clients.filter(client => client.name.toLowerCase().includes(query.toLowerCase()));
}