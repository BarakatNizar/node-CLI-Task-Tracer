https://roadmap.sh/projects/task-tracker

Task Tracer Node CLI project.

This project is aim to implement the CLI packages like Commander.js - Inquirer for I/O processes along with terminal .

Also for nice design and colorfull env , figlet , chulk and gradient pckgs.

First run  `{npm install}` to install the required packages.

Then run `{node index.js}`

    Usage: node index.js [options] [command]

    Options:
    -h, --help                            display help for command

    Commands:
      add <desc (text)>                     Add new Task
      delete <id (Number) >                 Remove a task by its id
      update <id (Number) > <desc (text) >  Update task description by its id
      get-task <id (Number) >               Get Task by its id
      mark-in-progress <id (Number) >       Mark task as `in-progress` by its id
      mark-done <id (Number) >              Mark task as `done` by its id
      list [status]                         Show all my tasks
      listen                                Listen mode
      help [command]                        display help for command







    You have to start a json-server server locally with the default port 3000.

    It must be : "http://localhost:3000/tasks"

    
    Otherwise you have to change the variable in `manager.js` file :
        
        taskURL = "YOUR API" .
    

        Usages:

        node index.js add "description"

        node index.js update 0 "newDesc" 

        node index.js list
        node index.js list done
        node index.js list todo
        node index.js list in-progress




And for listen mode:
    just run :
        
        node index.js listen


