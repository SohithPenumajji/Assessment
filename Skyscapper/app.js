// Tour type data
var tourTypeData = {
    "City Sightseeing": {
        "costPerDay": 2000,
        "discount": [5, 10] // 10% for >=3 days, 5% for <3 days
    },
    "Historical Tour": {
        "costPerDay": 3000,
        "discount": [8, 15] // 15% for >=3 days, 8% for <3 days
    },
    "Adventure Trip": {
        "costPerDay": 4000,
        "discount": [10, 20] // 20% for >=3 days, 10% for <3 days
    }
};

// Function 1: showCostDetails
function showCostDetails() {
    try {
        // TODO: Get values from DOM and call other functions

        var selectedTour = document.getElementById('tourType').value;
        var numOfDays = document.getElementById('numDays').value;
        var numOfPeople = document.getElementById('numPeople').value;

       var tourDetails =  getTourDetails(selectedTour, numOfDays);
       var totalCost = computeTotalCost(tourDetails.costPerDay, tourDetails.discount, numOfPeople, numOfDays);

       var finalResult = document.getElementById('result').innerHTML = `For the ${selectedTour}, the total cost for ${numOfPeople} people over number of days is ${numOfDays} is ${totalCost}$ dollars.`
    } catch (err) {
        document.getElementById("result").innerHTML = "Error: " + err;
    }
    return false; // prevent form submission
}

// Function 2: getTourDetails
function getTourDetails(selectedTour, numOfDays) {
    try {
        // TODO: Extract costPerDay and discount from tourTypeData
        var costPerDay = tourTypeData[selectedTour].costPerDay;
        var discountArray = tourTypeData[selectedTour].discount;

        discountIndex = numOfDays >= 3 ? 1  : 0;
        var discount = discountArray[discountIndex];

        return {
            costPerDay:costPerDay,
            discount: discount
        }

    } catch (err) {
        throw "Error in getTourDetails: " + err;
    }
}

// Function 3: computeTotalCost
function computeTotalCost(costPerDay, discount, numPeople, numDays) {
    try {
        // TODO: Calculate total cost and apply discount

        var totalCost = costPerDay * numPeople * numDays;
        var discount = totalCost - (totalCost * discount / 100);

        return discount;
    } catch (err) {
        throw "Error in computeTotalCost: " + err;
    }
}
