
     var tasks = []; 
     logTasks();
    function logTasks() {
      console.log("✅ logTasks() works before its definition due to hoisting!");
    }

    for (var i = 0; i < 2; i++) {
      console.log("Hoisted var inside loop:", loopVar); 
      var loopVar = i;
    }


    // --------------------------------
    // FUNCTIONS
    // --------------------------------

     function assignTask() {
      let id = document.getElementById("taskId").value;
      let desc = document.getElementById("taskDesc").value;
      let priority = parseInt(document.getElementById("taskPriority").value);

      if (!id || !desc) {
        alert("Please enter valid task details!");
        return;
      }

      // Local function scope (nested function demo)
      function createTaskObject() {
        return { id: id, description: desc, priority: priority, completed: false };
      }

      let newTask = createTaskObject(); // call nested function
      tasks.push(newTask);
      document.getElementById("output").textContent = `Task '${desc}' assigned (ID: ${id})`;
    }

    // Function Expression → Complete Task
    const completeTask = function() {
      let id = document.getElementById("taskId").value;

      // findIndex() → update task status
      let index = tasks.findIndex(task => task.id == id);

      if (index !== -1) {
        tasks[index].completed = true;
        document.getElementById("output").textContent = `✅ Task ${id} marked as completed!`;
      } else {
        document.getElementById("output").textContent = `❌ Task ${id} not found.`;
      }
    };

    // Arrow Function → Get Pending Tasks
    const getPendingTasks = () => {
      let pending = tasks.filter(task => !task.completed);

      if (pending.length === 0) {
        document.getElementById("output").textContent = "🎉 No pending tasks!";
        return;
      }

      let result = "⏳ Pending Tasks:\n";
      // Block scope inside loop
      pending.forEach(task => {
        let status = task.completed ? "Done" : "Pending"; // block scope with let
        result += `ID: ${task.id}, Desc: ${task.description}, Priority: ${task.priority}, Status: ${status}\n`;
      });

      document.getElementById("output").textContent = result;
    };

    // Function to merge tasks of two employees
    function mergeTasks() {
      let emp1Tasks = [
        { id: "101", description: "Prepare Report", priority: 2, completed: false },
        { id: "102", description: "Client Call", priority: 1, completed: true }
      ];
      let emp2Tasks = [
        { id: "201", description: "Update Website", priority: 3, completed: false },
        { id: "202", description: "Team Meeting", priority: 2, completed: false }
      ];

      // concat() → Merge employee tasks
      tasks = tasks.concat(emp1Tasks, emp2Tasks);

      document.getElementById("output").textContent = "📌 Tasks merged from Employee 1 and Employee 2!";
    }

    // Function to show all tasks
    function showAllTasks() {
      if (tasks.length === 0) {
        document.getElementById("output").textContent = "No tasks assigned!";
        return;
      }

      // sort() → Sort by priority (1 = High, 2 = Medium, 3 = Low)
      tasks.sort((a, b) => a.priority - b.priority);

      let result = "📋 All Tasks:\n";
      tasks.forEach(task => {
        result += `ID: ${task.id}, Desc: ${task.description}, Priority: ${task.priority}, Status: ${task.completed ? "Done" : "Pending"}\n`;
      });

      document.getElementById("output").textContent = result;
    }