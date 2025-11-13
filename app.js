const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");

// Password requirement elements
const reqLength = document.getElementById("req-length");
const reqLower = document.getElementById("req-lower");
const reqUpper = document.getElementById("req-upper");
const reqNumber = document.getElementById("req-number");
const reqSpecial = document.getElementById("req-special");

// Real-time password strength check
passwordInput.addEventListener("input", () => {
    const val = passwordInput.value;

    reqLength.classList.toggle("valid", val.length >= 8);
    reqLower.classList.toggle("valid", /[a-z]/.test(val));
    reqUpper.classList.toggle("valid", /[A-Z]/.test(val));
    reqNumber.classList.toggle("valid", /\d/.test(val));
    reqSpecial.classList.toggle("valid", /[@$!%*?&]/.test(val));
});

// Toggle password visibility
document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.target);
        if (target.type === "password") {
            target.type = "text";
            btn.textContent = "visibility_off";
        } else {
            target.type = "password";
            btn.textContent = "visibility";
        }
    });
});

// formsubmit
form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (validateform()) {
        alert("sucessfully submit data");
        //reset
        form.reset();

        // clear validation style
        document.querySelectorAll(".form-group").forEach((group) => {
            group.classList.remove("success", "error");
            const small = group.querySelector("small");
            if (small) small.innerText = "";
        });

        //reset password requirements
        document.querySelectorAll(".password-requirements li").forEach((li) => {
            li.classList.remove("valid");
        });

        //reset password visibility icons
        document.querySelectorAll(".toggle-password").forEach((btn) => {
            btn.textContent = "visibility";
        });
    }

});


function valiDateform() {
    isValid = true;
}
//name 
if (nameInput.value.trim() === "") {
    setError(nameInput, "Name is required");
    isValid = false;
  } else if (!/^[a-zA-Z\s]+$/.test(nameInput.value.trim())) {
    setError(nameInput, "Name must contain only letters");
    isValid = false;
  } else {
    setSuccess(nameInput);
  }

  //email
   if (emailInput.value.trim() === "") {
    setError(emailInput, "Email is required");
    isValid = false;
  } else if (!/^\S+@\S+\.\S+$/.test(emailInput.value.trim())) {
    setError(emailInput, "Email is not valid");
    isValid = false;
  } else {
    setSuccess(emailInput);
  }

  //phone
   if (phoneInput.value.trim() === "") {
    setError(phoneInput, "Phone number is required");
    isValid = false;
  } else if (!/^\d{10}$/.test(phoneInput.value.trim())) {
    setError(phoneInput, "Phone number must be 10 digits");
    isValid = false;
  } else {
    setSuccess(phoneInput);
  }

  //password
   const passVal = passwordInput.value.trim();
  if (passVal === "") {
    setError(passwordInput, "Password is required");
    isValid = false;
  } else if (
    !(
      passVal.length >= 8 &&
      /[a-z]/.test(passVal) &&
      /[A-Z]/.test(passVal) &&
      /\d/.test(passVal) &&
      /[@$!%*?&]/.test(passVal)
    )
  ) {
    setError(passwordInput, "Password does not meet all requirements");
    isValid = false;
  } else {
    setSuccess(passwordInput);
  }

  //confirm pw
   if (confirmInput.value.trim() === "") {
    setError(confirmInput, " Confirm Password is required");
    isValid = false;
  } else if (confirmInput.value.trim() !== passwordInput.value.trim()) {
    setError(confirmInput, "Password does not match");
    isValid = false;
  } else {
    setSuccess(confirmInput);
  }
  return isValid;
}

function setError(input, message) {
  const formGroup = input.parentElement;
  formGroup.classList.remove("success");
  formGroup.classList.add("error");
  const small = formGroup.querySelector("small");
  if (small) small.innerText = message;
}
function setSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.classList.remove("error");
  formGroup.classList.add("success");
  const small = formGroup.querySelector("small");
  if (small) small.innerText = "Looks Good!";
}
