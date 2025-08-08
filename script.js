const calculateArea = document.querySelector(".wrapper .calculate-area");
const btns = document.querySelectorAll(".wrapper .btn-group .btn");

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const currentValue = calculateArea.textContent;

    if (btn.value === "clear") {
      calculateArea.textContent = "0";
    } else if (btn.value === "delete") {
      calculateArea.textContent = currentValue.length === 1 ? "0" : currentValue.slice(0, -1);
    } else if (btn.value === "equal") {
      try {
        let expression = currentValue
          .replace(/([\d.]+)%([\d.]+)/g, "$1*$2/100")
          .replace(/([\d.]+)([+\-*/])([\d.]+%)/g, "$1$2($1*$3/100)");
        calculateArea.textContent = eval(expression);
      } catch (error) {
        calculateArea.textContent = "Error";
      }
    } else {
      calculateArea.textContent = currentValue === "0" && btn.value !== "%" ? btn.value : currentValue + btn.value;
    }
  });
});