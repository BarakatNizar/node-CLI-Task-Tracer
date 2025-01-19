import chalk from "chalk";
import inquirer from "inquirer";
import gradient from "gradient-string";
import chalkAnimation from "chalk-animation";
import figlet from "figlet";
import { createSpinner } from "nanospinner";

import { TaskManagerDirect , tskStatus } from "./manager.js";
import { program  } from "commander";


program
  .name('task_cli')
  .description('Task Tracer \nUsage Example : task_cli add "My first todo" \n Make sure you have a json-server API as `http://localhost:PORT/tasks` , \n the default port 3000, if not please edit the taskURL in `manager.js` file.')


//  Task CRUD
program.command('add')
  .description('Add new Task')
  .argument('<desc (text)>', 'Description')
  .action(async(desc) => {
    const res = await TaskManagerDirect.addTask(desc);
    console.log(res.message);
    });
program.command('delete')
  .description('Remove a task by its id')
  .argument('<id (Number) >', 'task id number')
  .action(async(tId) => {
    const res = await TaskManagerDirect.deleteTask(tId);
    console.log(res.message);
    });
program.command('update')
    .description('Update task description by its id')
    .argument('<id (Number) >', 'task id number' )
    .argument('<desc (text) >', 'new description' )
    .action(async(tId , newDesc) => {
      const res = await TaskManagerDirect.updateTask(tId,newDesc);
      console.log(res.message);
  });
program.command('get-task')
  .description('Get Task by its id')
  .argument('<id (Number) >', 'task id number' )
  .action(async(tId ) => {
    const res = await TaskManagerDirect.getTask(tId)
    console.log(res.message);
    console.log(res?.data);
});

//   Mark task status commands
program.command('mark-in-progress')
.description('Mark task as `in-progress` by its id')
.argument('<id (Number) >', 'task id number' )
  .action(async(tId) => {
    const res = await TaskManagerDirect.markInProgressTask(tId);
    console.log(res.message);
});

program.command('mark-done')
  .description('Mark task as `done` by its id')
  .argument('<id (Number) >', 'task id number' )
  .action(async(tId) => {
    const res = await TaskManagerDirect.markInProgressTask(tId);
    console.log(res.message);
});


// Listing tasks:
program.command('list')
  .description('Show all my tasks')
  .argument('[status]', 'List task by status {done|todo|in-progress}' )
  .action(async( status) => {
    let res;  
    if (!status){
        res = await TaskManagerDirect.getTasks()
    }
    else 
        switch (status) {
            case tskStatus.done:
                res = await TaskManagerDirect.getDoneTasks()      
                break;
            case tskStatus.in_progress:
                res = await TaskManagerDirect.getInProgressTasks()        
                break;
            case tskStatus.todo:
                res = await TaskManagerDirect.getTodoTasks();        
                break;
            default:
                res={message:"Please insert one of these status: `done` , `todo` or `in-progress`." }; 
                break;
        }

    console.log(res.message);
    console.log(res?.data);
});


//  Listen Mode:

//figlet :

var spinner = createSpinner("Loading ...");

function figletWelcome(){
    console.clear();
    const msg= `Ya Halla , Welcome to node.js CLI Task Tracer !`;

    figlet(msg,(err,data)=>{
        let content=gradient.instagram.multiline(data) +"\n";
        console.log(content);
    })

}


async function asktId(){
    const answers = await inquirer.prompt({
        name:"tId",
        type:'input',
        message:"Insert task Id : ",
        default(){
            return 0 ;
        },
    });
    return answers.tId;
}

async function askDesc(){
    const answers = await inquirer.prompt({
        name:"desc",
        type:'input',
        message:"Insert task desc : ",
        default(){
            return "" ;
        },
    });
    return answers.desc;
}


async function mainInterface(){

    figletWelcome();

    await (async() => {
        const sleep = (ms=1000)=> new Promise((r)=> setTimeout(r,ms));
        const rainbowTitle= chalkAnimation.rainbow("Welcome Tasker !");
        await sleep();
        rainbowTitle.stop();
    })();

    console.log(`${chalk.bgBlue("We are here to serve you.\nJust pick a choice")}`);
    let choice;
    while(choice!=="Exit"){
        choice = await inquirer.prompt({
            name:"Choice",
            type:'list',
            message:"",
            choices:[
                "List All tasks",
                "Add new task",
                "Update a Task",
                "Delete a Task",
                "Mark task as in-progress",
                "Mark task as done ",
                "Get Task by Id",
                "List done tasks",
                "List todo tasks",
                "List in-progress tasks",
                "Exit"
            ],
        });

        if (choice.Choice==="Exit"){
            console.clear();
            break;
        }

        let data=[] , res , tId , desc;
        switch (choice.Choice) {
            case "List All tasks":
                res= await TaskManagerDirect.getTasks();
                data = res?.data || [];
                break;
            case "Add new task":
                desc = await askDesc();
                spinner.start();
                res= await TaskManagerDirect.addTask(desc);
                data=res?.data||[];
                break;
            case "Update a Task":
                tId = await asktId();
                desc = await askDesc();
                spinner.start();
                res= await TaskManagerDirect.updateTask(tId,desc);
                data=res?.data||[];
                break;
            case "Delete a Task":
                tId = await asktId();
                spinner.start();
                res= await TaskManagerDirect.deleteTask(tId);
                data=res?.data||[];
                break;
            case "Mark task as in-progress":
                tId = await asktId();
                spinner.start();
                res= await TaskManagerDirect.markInProgressTask(tId)
                data=res?.data||[];
                break;
            case "Mark task as done ":
                tId = await asktId();
                spinner.start();
                res= await TaskManagerDirect.markDoneTask(tId)
                data=res?.data||[];
                break;
            case "Get Task by Id":
                tId = await asktId();
                spinner.start();
                res= await TaskManagerDirect.getTask(tId);
                data=res?.data||[];
                break;
            case "List done tasks" : 
                spinner.start();
                res= await TaskManagerDirect.getDoneTasks();
                data=res?.data||[];
                break;
            case "List todo tasks" : 
                spinner.start();
                res= await TaskManagerDirect.getTodoTasks();
                data=res?.data||[];
                break;
            case "List in-progress tasks":
                spinner.start();
                res= await TaskManagerDirect.getInProgressTasks();
                data=res?.data||[];
                break;
            default:
                res= {status:"400" , message:"Unexpected Error !"}
                break;
        }
        console.clear();
        if (res?.status>="400"){
            spinner.error({text:res.message});
        }else {
            spinner.success({text:res.message});
            data.length ? console.log(data) : console.log("No data to display for this choice");
        }

    }

}




program.command('listen')
    .description("Listen mode")
    .action(()=>{
        mainInterface();
    });




program.parse();


