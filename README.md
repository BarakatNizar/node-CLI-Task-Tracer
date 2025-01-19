Task Tracer Node CLI project.


This project is aim to implement the CLI packages like Commander.js - Inquirer for I/O processes along with terminal .

Also for nice design and colorfull env , figlet , chulk and gradient pckgs.








    Before you have to start a json-server server locally and the default port is 3000.

    It must be : "http://localhost:3000/tasks"

    
    Otherwise you have to change the variable in `manager.js` file :
        
        taskURL = "YOUR API" .



        Usages:

ADD:
        node index.js add "description"

UPDATE:
        node index.js update 0 "newDesc"  => syntax: node index.js update <Id> <Desc>


Listing:
        node index.js list
        node index.js list done
        node index.js list todo
        node index.js list in-progress




And for listen mode:
    just run :
        
        node index.js listen


