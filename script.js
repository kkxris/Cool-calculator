document.getElementById("showVideoBtn").addEventListener("click", function () {
  const num1 = document.getElementById("num1").value;
  const num2 = document.getElementById("num2").value;

  const imageContainer = document.getElementById("imageContainer");

  imageContainer.innerHTML = `
   <img src="result2.jpg" width="200" >
   <p>scan this to get your answer</p>
  `;
});