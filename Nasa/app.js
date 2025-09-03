// Global array to store missions
var missions = [];
var missionId = missions.length +1;


// Function 1: displayMissions
function displayMissions(missionList) {
    try {
        // TODO: Clear the "missions" div
        // TODO: If missionList is empty → show "No missions to display"
        // TODO: Else → loop and create mission card divs dynamically

        let res = document.getElementById('result');
        res.innerHTML = "";

        if(missionList.length === 0){
            res.innerHTML = "No missions to display";
        }else {
            missionList.forEach(mission => {
            res.innerHTML +=  `<div>
                                <h2>${mission.name}</h2>
                                <strong>Type :</strong> ${mission.type}<br>
                                </div>`
            });
        }
    } catch (err) {
        console.error("Error in displayMissions:", err);
    }
}

// Function 2: addMission
function addMission() {
    try {
        // TODO: Fetch values from input fields
        // TODO: Validate fields (if empty → alert)
        // TODO: Create mission object { name, type, crewSize, duration, launchingDate }
        // TODO: Push into missions array
        // TODO: Call displayMissions(missions) to refresh the list
        var vname = document.getElementById('missionName').value;
        var vtype = document.getElementById('missionType').value;
        if(vname === "" ||  vtype === "")
        {
            alert();
        }
        else {
            missions.push( {
                id: missionId,
                name: vname,
                type: vtype
            })

            missionId += 1;

            displayMissions(missions);
        }
    } catch (err) {
        console.error("Error in addMission:", err);
    }
}

// Function 3: displayMissionsByYear
function displayMissionsByYear() {
    try {
        // TODO: Get year from input
        // TODO: Validate year (if empty/invalid → alert)
        // TODO: Filter missions array where launchingDate year matches
        // TODO: Call displayMissions(filteredMissions)
        var fyear = document.getElementById('launchingDate').value;
        if(fyear === "")
        {
            alert();
        }
        else {
            var syear = parseInt(fyear);

            var  arr = missions.filter(mission => {
                let date = new Date(mission.date);
                let year = date.getFullYear();
                if(syear === year)
                {
                    return mission;
                }

            })

            displayMissions(arr);
        }
    } catch (err) {
        console.error("Error in displayMissionsByYear:", err);
    }
}
