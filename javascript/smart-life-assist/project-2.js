let choice;

do{
    console.log("Smart Life Assistant");
    console.log("press 1 Fitness Suggestion System");
    console.log("press 2 Monthly Budget Planner");
    console.log("press 3 Mobile Data Usage Alert System");
    console.log("press 4 Change Password");
    console.log("press 0 for Exit");
    choice = parseInt(prompt("Enter your choice:-"));

    if(choice == 1){
        let gender = prompt("enter yor Gender:-");
        let age = parseInt(prompt("Enter your Age:-"));
        let weight = parseFloat(prompt("Enter your Weight:-"));

            if(gender == 'male'){
            if(age >= 18 && age <= 24){
                if(weight >= 56 && weight <= 78){
                    console.log("You are fit");
                }else if(weight <= 56){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }
            else if(age >= 25 && age <= 34)
            {
                if(weight >= 58 && weight <= 80){
                    console.log("You are fit");
                }else if(weight <= 58){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }
            else if(age >= 35 && age <= 44)
            {
                if(weight >= 60 && weight <= 82){
                    console.log("You are fit");
                }else if(weight <= 60){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }
            else if(age >= 45 && age <= 54)
            {   
                if(weight >= 62 && weight <= 84){
                    console.log("You are fit");
                }else if(weight <= 62){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }
            else if(age >= 55 && age <= 100)
            {
                if(weight >= 61 && weight <= 83){
                    console.log("You are fit");
                }else if(weight <= 61){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }else{
                console.log("Age is not valid......");
            }
            }
            else if(gender == 'female'){
            if(age >= 18 && age <= 24){
                if(weight >= 47 && weight <= 65){
                    console.log("You are fit");
                }else if(weight <= 47){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }
            else if(age >= 25 && age <= 34)
            {
                if(weight >= 49 && weight <= 68){
                    console.log("You are fit");
                }else if(weight <= 49){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }
            else if(age >= 35 && age <= 44)
            {
                if(weight >= 51 && weight <= 70){
                    console.log("You are fit");
                }else if(weight <= 51){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }
            else if(age >= 45 && age <= 54)
            {   
                if(weight >=53 && weight <= 72){
                    console.log("You are fit");
                }else if(weight <= 53){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }
            else if(age >= 55 && age <= 100)
            {
                if(weight >= 54 && weight <= 73){
                    console.log("You are fit");
                }else if(weight <= 54){
                    console.log("You are underweight for your age. Consider a healthy diet.");
                }else{
                    console.log("You are overweight for your age. Consider a Losing weight.");
                }
            }else{
                console.log("Age is not valid......");
            }
            }
            else{
                console.log("invalid Gender......");
            }

    }else if(choice == 2){
            
        let salary = parseInt(prompt("Enter your monthly salary:-"));

        if( salary <= 10000){
            console.log("Spend cautiously and save more!");
        }
        else if(salary >= 10000 && salary <= 30000){
            console.log("Balanced budget!");
        }else{
            console.log("Your income is great! Consider investing in SIPs , Mutual funds.");
        }

    }else if(choice == 3){
        let data = parseInt(prompt("Enter Total data used in a month(in GB):-"));

        if( data <= 5){
            console.log("You are a low data user.");
        }
        else if(data >= 6 && data <= 15){
            console.log("You are a normal data user.");
        }else{
            console.log("You are a heavy data user. Upgrade your plan.");
        }

    }else if(choice == 4){
            var password = 12345;
            var oldpassword = parseInt(prompt("Enter your Old Password:"));
            var newpassword = parseInt(prompt("Enter your New Password:"));
            var confirm_password = parseInt(prompt("Please Confirm your New Password:"));

            if(password === oldpassword){
                if(newpassword != oldpassword){
                    if(newpassword === confirm_password){
                    password = newpassword;
                    console.log("Password changed successfully.");
                    console.log("Your Password is:",password);
                }else{
                    console.log(" New Passwords and confirm password do not match.");
                }
                }else{
                    console.log(" New Passwords and old password is same.")
                }
            }
            else{
                console.log("Your old Passwords do not match.");
            }
    }else if(choice == 0){

    }else{
        console.log("Invalid choice.....")
    }
}while(choice != 0);


