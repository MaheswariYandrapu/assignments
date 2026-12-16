let employees= [
    {name: "Alice Johnson", 
      baseSalary: 75000.0,
      experience: 5.1,
      rating: 4.2 
    },
    {name: "Bob Smith", 
      baseSalary: 68000.0,
      experience: 3.2,
      rating: 3.8 
    },
    {name: "Carol Davis", 
      baseSalary: 82000.0,
      experience: 7.1,
      rating: 4.5 
    },
    {name: "David Brown", 
      baseSalary: 90000.0,
      experience: 10.2,
      rating: 2.5 
    },
    {name: "Eva Green", 
      baseSalary: 60000.0,
      experience: 2.4,
      rating: 3.5
    }
    
];

let employeeHike=new Map<string, number>();


for (let employee of employees) {

    let variablePay: number = 0;
    let bonus: number = 0;
    let reward: number = 0;

    // Calculate variable pay and bonus
    if (employee.rating >= 4) {
        variablePay = 15;
        bonus = 1500;
    }
    else if (employee.rating >= 3) {
        variablePay = 10;
        bonus = 1200;
    }
    else {
        variablePay = 3;
        bonus = 300;
    }

    // Calculate extra reward
    if (employee.experience >= 5) {
        reward = 5000;
    }

    // Calculate hike amount
    let hike = (employee.baseSalary * variablePay / 100)
                + bonus + reward;

    // Calculate hike percentage
    let hikePercentage = (hike / employee.baseSalary) * 100;

    // Store employee name and hike percentage in Map
    employeeHike.set(employee.name, hikePercentage);
}

// Print Map values for every employee
for (let [name, percentage] of employeeHike) {
    console.log(`${name}: ${percentage}%`);
}