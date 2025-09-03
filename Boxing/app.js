// Function 1: displayResult
function displayResult() {
    try {
        // TODO: Fetch fullName, phoneNumber, and clubCode using DOM
        // TODO: Call validatePhoneNumber(phone) and validateClubCode(clubCode)
        // TODO: If both are true → show success message
        // TODO: Else → show error message

        var fullName = document.getElementById('fullName').value;
        var phoneNumber = document.getElementById('phoneNumber').value;
        var clubCode = document.getElementById('clubCode').value;

        var isValidate = validateClubCode(phoneNumber);
        var isCode = validateClubCode(clubCode);

        var result = document.getElementById('output');
        if(isValidate && isCode)
        {
            return output.innerHTML = `Success`;
        }
        else
        {
            return  output.innerHTML = `Error`;
        }
    } catch (err) {
        document.getElementById("output").innerHTML = "Error: " + err;
    }
    return false; // Prevent form submission
}

// Function 2: validatePhoneNumber
function validatePhoneNumber(phone) {
    try {
        // TODO: Check if phone contains exactly 10 digits using RegEx
        // Return true or false
        var isRight = /^\d{10}$/;
        return isRight.test(phone);
    } catch (err) {
        throw "Error in validatePhoneNumber: " + err;
    }
}

// Function 3: validateClubCode
function validateClubCode(clubCode) {
    try {
        // TODO: Check if clubCode starts with 'SPC' followed by exactly 5 digits
        // Return true or false
        var isCode = /^SPC\d{5}$/;
        return isCode.test(clubCode);

    } catch (err) {
        throw "Error in validateClubCode: " + err;
    }
}
