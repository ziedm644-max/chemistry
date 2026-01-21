// بيانات الطلاب
const students = {
  "577723": { name: "احمد علي", level: "الصف الأول" },
  "536361": { name: "محمد اسامه", level: "الصف الثاني" },
  "112773": { name: "عمر ربيع", level: "الصف الثالث" }
};

// تسجيل الدخول
function login() {
  const name = document.getElementById("name").value.trim();
  const code = document.getElementById("code").value.trim();

  if(name === "ziad"){ // المدير
    localStorage.setItem("role","admin");
    window.location.href = "platform.html";
    return;
  }

  if(students[code]){
    localStorage.setItem("role","student");
    localStorage.setItem("studentName", students[code].name);
    localStorage.setItem("level", students[code].level);
    localStorage.setItem("studentCode", code);
    window.location.href = "platform.html";
  } else {
    alert("البيانات غلط");
  }
}
