
let bagItems = JSON.parse(localStorage.getItem('bagItems')) || [];
let bagItemObjects = [];
const convfee = 99;
onLoad();

function onLoad() {
    loadBagItemObjects();
    displayBagItems();
    displayBagSummary();
}

function displayBagSummary() {
    let bagSummaryElement = document.querySelector('.bag-summary');
    let totalItems = bagItemObjects.length;
    let totalMRP = 0;
    let totaldiscount = 0;
    let finalpayment = 0;

    bagItemObjects.forEach(bagitem => {
        totalMRP += bagitem.original_price;
        totaldiscount += bagitem.original_price - bagitem.current_price;
    })
    if (totalItems > 0) {
        finalpayment += totalMRP - totaldiscount + convfee;
    } else {
        // displayBagSummary();
        finalpayment = 0;
    }

    bagSummaryElement.innerHTML = `
        <div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${totalItems}) </div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">Rs${totalMRP}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount">-Rs${totaldiscount}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs ${totalItems > 0 ? convfee : 0}</span>
            </div>
            <hr>
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              
              <span class="price-item-value">Rs ${finalpayment}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>
        </div>
    `
}
function loadBagItemObjects() {
    console.log(bagItems);

    bagItemObjects = bagItems.map(itemId => {
        for (let i = 0; i < items.length; i++) {
            if (itemId == items[i].id) {
                return items[i];
            }
        }
        return null;
    }).filter(item => item != null);
    console.log(bagItemObjects);
}


function displayBagItems() {
    let containerElement = document.querySelector('.bag-items-container');
    let innerhtml = '';
    bagItemObjects.forEach(bagItem => {
        innerhtml += generateItemHTML(bagItem);
    });
    containerElement.innerHTML = innerhtml;

    let remove_buttons = document.querySelectorAll('.remove-from-cart');
    remove_buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        let productId = e.target.dataset.id;
        removeFromBag(productId);
    });
});
}

function generateItemHTML(item) {
    return `
        <div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}">
            </div>

            <div class="item-right-part">
                <div class="company">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price-container">
                    <span class="current-price">${item.current_price}</span>
                    <span class="original-price">${item.original_price}</span>
                    <span class="discount-percentage">${item.discount_percentage}</span>
                </div>
                <div class="return-period">
                    <span class="return-period-days">14 days</span> return available
                </div>
                <div class="delivery-details">
                    Delivery by
                    <span class="delivery-details-days">10 Oct 2023</span>
                </div>
            </div>

            <div class="remove-from-cart"  data-id = "${item.id}">X</div>
        </div>

    `
}





function removeFromBag(productId) {
    bagItems = bagItems.filter(itemid => itemid != productId);

    localStorage.setItem('bagItems', JSON.stringify(bagItems));
    loadBagItemObjects();
    displayBagIcon();
    displayBagItems();
    displayBagSummary();
}