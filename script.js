// إنشاء حساب جديد
function signup() {
  const name = document.getElementById("name").value;
  const pass = document.getElementById("pass").value;

  if (!name || !pass) {
    alert("⚠️ لازم تدخل اسم وكلمة مرور");
    return;
  }

  // مسح أي بيانات قديمة
  localStorage.clear();

  // حفظ الحساب الجديد
  localStorage.setItem("username", name);
  localStorage.setItem("password", pass);

  alert("✅ تم إنشاء الحساب بنجاح! البيانات بدأت من جديد");
  // تحويل لصفحة تسجيل الدخول
  window.location.href = "login.html";
}

// تسجيل الدخول
function login() {
  const name = document.getElementById("name").value;
  const pass = document.getElementById("pass").value;

  const savedName = localStorage.getItem("username");
  const savedPass = localStorage.getItem("password");

  if (name === savedName && pass === savedPass) {
    alert("🤖 مبرمج: أهلاً " + savedName + "، تم تسجيل دخولك بسرعة!");
    // يدخل على الصفحة الرئيسية
    window.location.href = "index.html";
  } else {
    alert("⚠️ اسم المستخدم أو كلمة المرور غير صحيحة");
  }
}


