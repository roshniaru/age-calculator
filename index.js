document.addEventListener("DOMContentLoaded", () => {
  const dob = document.getElementById("dob");
  const ageDate = document.getElementById("ageDate");
  const todayBtn = document.getElementById("todaybtn");
  const calcBtn = document.getElementById("Calculatebtn");
  const resetBtn = document.getElementById("resetbtn");
  const result = document.getElementById("result");

  
  todayBtn.addEventListener("click", () => {
    const today = new Date().toISOString().split("T")[0];
    ageDate.value = today;
  });

 
  calcBtn.addEventListener("click", () => {
    if (!dob.value) {
      result.textContent = " Please select your date of birth.";
      return;
    }

    if (!ageDate.value) {
      result.textContent = " Please select a target date.";
      return;
    }
    
     

    const birth = new Date(dob.value);
    const target = new Date(ageDate.value);

    if (target < birth) {
      result.textContent = " Age date cannot be before date of birth.";
      return;
    }
    
    const today =new Date();
    if(target>today)
    {
       result.textContent = " Age date cannot be future.";
      return;
    }

  
   

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonthDays = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonthDays;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    result.innerHTML = ` You are <b>${years}</b> years, <b>${months}</b> months, and <b>${days}</b> days old.`;
  });


  resetBtn.addEventListener("click", () => {
    dob.value = "";
    ageDate.value = "";
    result.textContent = "";
  });
});



const input = document.getElementById("tempInput");
const from = document.getElementById("fromUnit");
const to = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("tempResult");


convertBtn.addEventListener("click", function() {
  let temp = parseFloat(input.value);

  
  if (isNaN(temp)) {
    result.textContent = " Please enter a number!";
    return;
  }

  
  let celsius;
  if (from.value === "C") {
    celsius = temp;
  } else if (from.value === "F") {
    celsius = (temp - 32) * 5 / 9;
  } else if (from.value === "K") {
    celsius = temp - 273.15;
  }

  
  let finalTemp;
  if (to.value === "C") {
    finalTemp = celsius;
  } else if (to.value === "F") {
    finalTemp = (celsius * 9 / 5) + 32;
  } else if (to.value === "K") {
    finalTemp = celsius + 273.15;
  }

  
  result.innerHTML = ` Result: <b>${finalTemp.toFixed(2)}° ${to.value}</b>`;
});


clearBtn.addEventListener("click", function() {
  input.value = "";
  result.textContent = "";
});
