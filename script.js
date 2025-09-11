const inputNumber = document.getElementById("number");
const convertBtn = document.getElementById("convert-btn");
const divOutput = document.getElementById("output");

const toRoman = (num) => {
  const romanMap = [
    { value: 1000, symbol: "M" },
    { value: 900, symbol: "CM" },
    { value: 500, symbol: "D" },
    { value: 400, symbol: "CD" },
    { value: 100, symbol: "C" },
    { value: 90, symbol: "XC" },
    { value: 50, symbol: "L" },
    { value: 40, symbol: "XL" },
    { value: 10, symbol: "X" },
    { value: 9, symbol: "IX" },
    { value: 5, symbol: "V" },
    { value: 4, symbol: "IV" },
    { value: 1, symbol: "I" },
  ];

  let result = "";

  for (const { value, symbol } of romanMap) {
    while (num >= value) {
      result += symbol;
      num -= value;
    }
  }

  return (divOutput.innerText = result);
};

convertBtn.addEventListener("click", () => {
  const inputValue = inputNumber.value.trim();
  if (inputValue === "") {
    divOutput.innerText = "Please enter a valid number";
  } else if (parseInt(inputValue) < 1) {
    divOutput.innerText = "Please enter a number greater than or equal to 1";
  } else if (parseInt(inputValue) >= 4000) {
    divOutput.innerText = "Please enter a number less than or equal to 3999";
  } else {
      toRoman(inputNumber.value);
  }
});
