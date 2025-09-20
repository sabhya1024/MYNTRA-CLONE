const BAG_KEY =  'bagItems';
function onload() {
    let bagItemsstr = localStorage.getItem(BAG_KEY);
    bagItems = bagItemsstr ? JSON.parse(bagItemsstr) : [];
    displayItemsOnHomePage();
    displayBagIcon();
}
onload();
function displayItemsOnHomePage(){
    let itemsContainerElement = document.querySelector('.items-container');
    if (!itemsContainerElement) {
        return;
    }
    
    let innerHTML = '';
    items.forEach(item=> {
    innerHTML+=`
    <div class="item-container">
        <img src="${item.image}" alt="item image" class="item-image">
        <div class="rating">
            ${item.rating.stars}⭐  | ${item.rating.count}
        </div>
        <div>${item.company_name}</div>
        <div class="item-name">${item.item_name}</div>
        <div class="price">
            <span class="current-price">Rs ${item.current_price}</span>
            <span class="original-price">${item.original_price}</span>
            <span class="discount">(${item.discount_percentage}% OFF)</span>
        </div>
        <button class="btn-add-bag" data-id="${item.id}">Add to bag</button>
    </div>
    `;
    })
    itemsContainerElement.innerHTML = innerHTML;

    let buttons = document.querySelectorAll('.btn-add-bag')
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            let productId = e.target.dataset.id;
            console.log("e",e);
        addToBag(productId);
    });
})
}

function displayBagIcon() {
    let bagitemcountelement = document.querySelector('.bag-item-count');
    if (bagItems.length > 0) {
        bagitemcountelement.style.visibility = 'visible';
        bagitemcountelement.innerText = bagItems.length;
    }    
    else {
        bagitemcountelement.style.visibility = 'hidden';
    }
}


function addToBag(productId) {
    if (!bagItems.includes(productId)) {
        bagItems.push(productId);
        displayBagIcon();
        console.log(bagItems);
        localStorage.setItem(BAG_KEY, JSON.stringify(bagItems));
    }
}


