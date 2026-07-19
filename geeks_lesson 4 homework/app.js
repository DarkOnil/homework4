// 1. Рейтинг фильма
function getRatingStars(rating) {
    if (rating < 1 || rating > 5) {
        return "";
    }

    return "★".repeat(rating);
}

console.log(getRatingStars(5));
console.log(getRatingStars(2));
console.log(getRatingStars(10));
console.log(getRatingStars(-5));


// 2. Цена со скидкой
function getPrice(price, discount) {
    return price - (price * discount / 100);
}

console.log(getPrice(1000, 50));
console.log(getPrice(800, 25));


// 3. Обезличивание строки
function depersonalize(name) {
    if (name.length <= 2) {
        return name;
    }

    let stars = "_".repeat(name.length - 2);

    return name[0] + stars + name[name.length - 1];
}

console.log(depersonalize("Азамат"));
console.log(depersonalize("Батырбеков"));
console.log(depersonalize("Нурбекович"));


// 4. Сумма четных и нечетных чисел
function evenOddSum(arr) {
    let even = 0;
    let odd = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            even += arr[i];
        } else {
            odd += arr[i];
        }
    }

    return [even, odd];
}

console.log(evenOddSum([50, 60, 60, 45, 71]));


