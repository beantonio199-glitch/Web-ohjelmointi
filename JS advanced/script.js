const staffNames = ["Mike Mills", "Alice Aston", "Jordan Lewis", "Mary Mills", "Philip Patterson"];

const staffMembers = [
    {name: "Mike Mills", position: "Secretary"},
    {name: "Alice Aston", position: "Sales Manager"},
    {name: "Jordan Lewis", position: "HR Manager"},
    {name: "Mary Mills", position: "Boss"},
    {name: "Philip Patterson", position: "Web Developer"}
];

const staffWithLocations = [
    {name: "Mike Mills", position: "Secretary", location: "California"},
    {name: "Alice Aston", position: "Sales Manager", location: "Barcelona, Spain"},
    {name: "Jordan Lewis", position: "HR Manager", location: "Milan, Italy"},
    {name: "Mary Mills", position: "Boss", location: "Hamburg, Germany"},
    {name: "Philip Patterson", position: "Web Developer", location: "London, England"}
];

const products = [
    {id: 1, name: "coffee", price: 2.90, category: "drink", discount: false},
    {id: 2, name: "tea", price: 1.90, category: "drink", discount: false},
    {id: 3, name: "chocolate cake", price: 3.90, category: "bakery", discount: true},
    {id: 4, name: "strawberry cake", price: 4.90, category: "bakery", discount: false},
    {id: 5, name: "orange juice", price: 2, category: "drink", discount: true}
];

function createCell(row, text, elementName) {
    const cell = document.createElement(elementName);
    cell.textContent = text;
    row.appendChild(cell);
}

function renderList(items, containerId, formatter) {
    const list = document.getElementById(containerId);
    if (!list) {
        return;
    }

    items.forEach(function (item) {
        const listItem = document.createElement("li");
        listItem.textContent = formatter(item);
        list.appendChild(listItem);
    });
}

function renderTable(items, containerId, columns) {
    const table = document.getElementById(containerId);
    if (!table) {
        return;
    }

    table.innerHTML = "";
    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    columns.forEach(function (column) {
        createCell(headRow, column.label, "th");
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    items.forEach(function (item) {
        const row = document.createElement("tr");
        columns.forEach(function (column) {
            createCell(row, item[column.key], "td");
        });
        tbody.appendChild(row);
    });
    table.appendChild(tbody);
}

function initStaffPages() {
    renderList(staffNames, "staffNames", function (name) {
        return name;
    });

    renderList(staffMembers, "staffObjects", function (person) {
        return person.name + ", " + person.position;
    });

    renderTable(staffWithLocations, "staffTable", [
        {key: "name", label: "name"},
        {key: "position", label: "position"},
        {key: "location", label: "location"}
    ]);
}

function initProductSelect() {
    const select = document.getElementById("productSelect");
    if (!select) {
        return;
    }

    products.forEach(function (product) {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent = product.name;
        select.appendChild(option);
    });

    select.addEventListener("change", function () {
        const product = products.find(function (item) {
            return item.id === Number(select.value);
        });
        const form = document.getElementById("productDetails");

        if (!product) {
            form.classList.add("hidden");
            return;
        }

        document.getElementById("productId").value = product.id;
        document.getElementById("productName").value = product.name;
        document.getElementById("productPrice").value = product.price;
        form.classList.remove("hidden");
    });
}

function renderProductTable(items, tableId) {
    renderTable(items, tableId, [
        {key: "id", label: "id"},
        {key: "name", label: "name"},
        {key: "price", label: "price"},
        {key: "category", label: "category"},
        {key: "discount", label: "discount"}
    ]);
}

function initPriceFilter() {
    const button = document.getElementById("applyPriceFilter");
    if (!button) {
        return;
    }

    function filterProducts() {
        const maxPrice = Number(document.getElementById("maxPrice").value) || 0;
        renderProductTable(products.filter(function (product) {
            return product.price <= maxPrice;
        }), "productsTable");
    }

    button.addEventListener("click", filterProducts);
    filterProducts();
}

function initAdvancedFilters() {
    const button = document.getElementById("applyProductFilters");
    if (!button) {
        return;
    }

    function filterProducts() {
        const maxPrice = Number(document.getElementById("maxPrice").value);
        const category = document.getElementById("categoryFilter").value;
        const onlyDiscount = document.getElementById("discountFilter").checked;

        let filtered = products.slice();
        if (maxPrice) {
            filtered = filtered.filter(function (product) {
                return product.price <= maxPrice;
            });
        }
        if (category) {
            filtered = filtered.filter(function (product) {
                return product.category === category;
            });
        }
        if (onlyDiscount) {
            filtered = filtered.filter(function (product) {
                return product.discount;
            });
        }

        renderProductTable(filtered, "productsTable");
    }

    button.addEventListener("click", filterProducts);
    filterProducts();
}

function initSortByPrice() {
    const table = document.getElementById("priceSortedProducts");
    if (!table) {
        return;
    }

    const sorted = products.slice().sort(function (a, b) {
        return a.price - b.price;
    });
    renderProductTable(sorted, "priceSortedProducts");
}

function initSelectedSort() {
    const select = document.getElementById("sortCriteria");
    if (!select) {
        return;
    }

    function sortProducts() {
        const key = select.value;
        const sorted = products.slice().sort(function (a, b) {
            if (typeof a[key] === "string") {
                return a[key].localeCompare(b[key]);
            }
            return Number(a[key]) - Number(b[key]);
        });
        renderProductTable(sorted, "selectedSortedProducts");
    }

    select.addEventListener("change", sortProducts);
    sortProducts();
}

async function initTodos() {
    const table = document.getElementById("todosTable");
    if (!table) {
        return;
    }

    const titleSearch = document.getElementById("titleSearch");
    const userSelect = document.getElementById("userSelect");
    const completedOnly = document.getElementById("completedOnly");
    let todos = [];

    function renderTodos() {
        const titleText = titleSearch.value.toLowerCase();
        const selectedUser = userSelect.value;
        let filtered = todos.filter(function (todo) {
            return todo.title.toLowerCase().includes(titleText);
        });

        if (selectedUser) {
            filtered = filtered.filter(function (todo) {
                return String(todo.userId) === selectedUser;
            });
        }

        if (completedOnly.checked) {
            filtered = filtered.filter(function (todo) {
                return todo.completed;
            });
        }

        renderTable(filtered, "todosTable", [
            {key: "userId", label: "userId"},
            {key: "id", label: "id"},
            {key: "title", label: "title"},
            {key: "completed", label: "completed"}
        ]);
    }

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos");
        todos = await response.json();

        [...new Set(todos.map(function (todo) {
            return todo.userId;
        }))].forEach(function (userId) {
            const option = document.createElement("option");
            option.value = userId;
            option.textContent = "User " + userId;
            userSelect.appendChild(option);
        });

        titleSearch.addEventListener("input", renderTodos);
        userSelect.addEventListener("change", renderTodos);
        completedOnly.addEventListener("change", renderTodos);
        renderTodos();
    } catch (error) {
        table.outerHTML = '<p class="error">Could not load todos from REST API.</p>';
    }
}

async function initWeather() {
    const citySelect = document.getElementById("citySelect");
    if (!citySelect) {
        return;
    }

    const result = document.getElementById("weatherResult");
    const apiKey = "20044a33de6978a7df8cc496aa4dab23";

    function showWeatherError(message) {
        result.innerHTML = "";
        const error = document.createElement("p");
        error.className = "error";
        error.textContent = message;
        result.appendChild(error);
    }

    citySelect.addEventListener("change", async function () {
        const city = citySelect.value;
        if (!city) {
            result.innerHTML = "";
            return;
        }

        if (apiKey === "YOUR_API_KEY") {
            result.innerHTML = '<p class="error">Set your OpenWeatherMap API key in script.js.</p>';
            return;
        }

        try {
            const url = "https://api.openweathermap.org/data/2.5/weather?q=" + encodeURIComponent(city) + "&appid=" + apiKey + "&units=metric";
            const response = await fetch(url);
            const data = await response.json();

            if (!response.ok) {
                showWeatherError("Weather data could not be loaded: " + data.message);
                return;
            }

            result.innerHTML =
                "<p>Temperature: " + data.main.temp + " °C</p>" +
                "<p>Humidity: " + data.main.humidity + " %</p>" +
                "<p>Wind speed: " + data.wind.speed + " m/s</p>";
        } catch (error) {
            showWeatherError("Weather data could not be loaded.");
        }
    });
}

initStaffPages();
initProductSelect();
initPriceFilter();
initAdvancedFilters();
initSortByPrice();
initSelectedSort();
initTodos();
initWeather();
