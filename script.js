let screen = document.getElementById("screen");
let historyList = document.getElementById("history-list");

// دالة إضافة الأرقام والرموز للشاشة
function add(x){
    screen.value += x;
}

// دالة حساب النتيجة وعرضها مع تسجيلها في السجل
function equal(){
    try {
        let expression = screen.value;
        
        // التأكد من أن الشاشة ليست فارغة قبل الحساب
        if (expression.trim() === "") return;

        let result = eval(expression);
        
        // إضافة العملية إلى السجل
        showHistory(expression, result);
        
        // عرض النتيجة على الشاشة الرئيسية
        screen.value = result;
    } catch (error) {
        screen.value = "Error"; // عرض خطأ في حال كانت المعادلة غير صالحة
    }
}

// دالة مسح الشاشة الرئيسية
function clr(){
    screen.value = "";
}

// دالة لإنشاء عنصر جديد وإضافته أعلى قائمة السجل
function showHistory(expression, result) {
    let li = document.createElement("li");
    li.innerText = `${expression} = ${result}`;
    
    // إدراج العملية الجديدة كأول عنصر في القائمة
    historyList.insertBefore(li, historyList.firstChild);
}

// دالة تفريغ السجل بالكامل
function clearHistory() {
    historyList.innerHTML = "";
}