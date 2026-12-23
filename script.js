// پیام خوش آمدگویی
window.addEventListener("load", function () {
    console.log("سایت ریاضی آموز با موفقیت اجرا شد!");

    console.log("به دنیای آموزش ریاضی خوش آمدید");
});


// انتخاب کارت های پایه تحصیلی
const gradeCards = document.querySelectorAll(".grade-card");

gradeCards.forEach(function(card) {

    const button = card.querySelector("a");

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const gradeName = card.querySelector("h3").textContent;

        alert("به بخش آموزش " + gradeName + " خوش آمدی!");

    });

});


// دکمه شروع یادگیری
const startButton = document.querySelector(".btn");

if (startButton) {

    startButton.addEventListener("click", function() {

        alert("آماده‌ای ریاضی را با هم یاد بگیریم؟");

    });

}


// پیام معرفی سایت
console.log("JavaScript سایت ریاضی آموز فعال شد.");