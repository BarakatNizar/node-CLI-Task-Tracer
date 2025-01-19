const taskURL = "http://localhost:3000/tasks";

const tskStatus = Object.freeze({
    todo:'todo',
    in_progress:'in-progress',
    done:'done'
})


class Task{
    constructor(description , id , _new=true , oldDate , status){
        this.id=id,
        this.description=description ;
        this.status=_new ? tskStatus.todo : status ;
        this.createdAt = _new ? new Date() : oldDate ;
        this.updatedAt = new Date();
    };
    getJSON(){
        return JSON.stringify(this);
    };
}

class TaskManagerDirect{
    
    static async addTask(description){
        if (description===""|| description===null)
            return {message:"Please insert description to add your task." , status:'400'}

        try {
            let nextId = await fetch(taskURL).then(res=>res.json()).then(tasks=>Number(tasks[tasks.length-1]?.id)+1);        
            if (!nextId){
                nextId=0;
            }
            const newTask = new Task(description, nextId.toString());
            
            const res = await fetch(taskURL , {method:"POST" ,body:newTask.getJSON() }).then(res=>res.json()).then(task=>task.id);
            return {message:`Task added Successfully (ID:${res})` , status:201};
        } catch (error) {
            return {message:`Error happened in addTask: ${error}` , status:'4xx'};
        }

    }
    static async deleteTask(tId){

        if (tId===null || tId===undefined){
                return {message:"Task id is missing!" , status:'400'}
        }
        if (isNaN(tId))
            return {message:"Task id is a number not a text !" , status:'405'};
        
        try{
            const res = await fetch(taskURL+`/${tId.toString()}` , {method:"DELETE"}).then(res=>{
                return {message: res.status<300 ? `Task (ID=${tId}) deleted Successfully !` : `(ID=${tId}) task Not Found !`, status:res.status}
            });
            return res;
        }catch(error){
            return {message:`Error happened in deleteTask: ${error}` , status:'4xx'};
        }

    }
    static async updateTask(tId,description){
        if (tId===null || tId===undefined)
            return {message:"Task id is missing!" , status:'400'}
        if (description===""|| description===null)
            return {message:"Please insert description to add your task." , status:'400'}

        if (isNaN(tId))
            return {message:"Task id is a number not a text !" , status:'405'};
        try {
            const res = await fetch(taskURL+`/${tId}` , {method:"PATCH" ,body:JSON.stringify({description , updatedAt:new Date()})}).then(res=>{
                return {message: res.status<300 ? `Task (ID=${tId}) updated Successfully !` : `(ID=${tId}) task Not Found !`, status:res.status}
                });
            return res;
        } catch (error) {
            return {message:`Error happened in deleteTask: ${error}` , status:'4xx'};            
        }

    }

    static async markDoneTask(tId){

        if (tId===null || tId===undefined)
            return {message:"Task id is missing!" , status:'400'}
        if (isNaN(tId))
            return {message:"Task id is a number not a text !" , status:'405'};
        try {
            const res = await fetch(taskURL+`/${tId}` , {method:"PATCH" ,body:JSON.stringify({status:tskStatus.done , updatedAt:new Date()})}).then(res=>{
                return {message: res.status<300 ? `Task (ID=${tId}) Completed !` : `(ID=${tId}) task Not Found !`, status:res.status}
                });
            return res;
        } catch (error) {
            return {message:`Error happened in markDoneTask: ${error}` , status:'4xx'};            
        }

    }
    static async markInProgressTask(tId){

        if (tId===null || tId===undefined)
            return {message:"Task id is missing!" , status:'400'}
        if (isNaN(tId))
            return {message:"Task id is a number not a text !" , status:'405'};
        try {
            const res = await fetch(taskURL+`/${tId}` , {method:"PATCH" ,body:JSON.stringify({status:tskStatus.in_progress , updatedAt:new Date()})}).then(res=>{
                return {message: res.status<300 ? `Task (ID=${tId}) is Pending !` : `(ID=${tId}) task Not Found !`, status:res.status}
                });
            return res;
        } catch (error) {
            return {message:`Error happened in markInProgressTask: ${error}` , status:'4xx'};            
        }

    }

    static async getTask(tId){

        if (tId===null || tId===undefined)
            return {message:"Task id is missing!" , status:'400'}
        if (isNaN(tId))
            return {message:"Task id is a number not a text !" , status:'405'};
        
        try{
            const res = await fetch(taskURL+`/${tId}` , {method:"GET"}).then(async (res)=>{
                return {message: res.status<300 ? `Task (ID=${tId}) is Loaded !` : `(ID=${tId}) task Not Found !`, status:res.status , data:res.status<300 ? await res.json() : undefined } ;
                });
            
            return res;
        }catch(error){
            return {message:`Error happened in getTask: ${error}` , status:'4xx'};            
        }

    }

    //All tasks
    static async getTasks(){
        try{
            const res = await fetch(taskURL, {method:"GET"}).then(res=>res.json());
            return {message:"Tasks is Loaded Successfully !" , status:200 , data : res};

        }catch(error){
            return {message:`Error happened in getTasks: ${error}` , status:'4xx'};            
        }
    }

    //By Status:
    static async getDoneTasks(){
        try{
            //We can also get all the tasks and then filter by status
            // let tasks = res.filter(task=>task.status === tskStatus.done );
            const res = await fetch(taskURL+`?status=${tskStatus.done}` , {method:"GET"}).then(res=>res.json());
            return {message:"Completed tasks is Loaded Successfully !" , status:200 , data : res};
            
        }catch(error){
            return {message:`Error happened in getTasks: ${error}` , status:'4xx'};            
        }
    }
    
    static async getTodoTasks(){
        try{
            const res = await fetch(taskURL+`?status=${tskStatus.todo}` , {method:"GET"}).then(res=>res.json());
            return {message:"Completed tasks is Loaded Successfully !" , status:200 , data : res};
            
        }catch(error){
            return {message:`Error happened in getTasks: ${error}` , status:'4xx'};            
        }
    }
    
    static async getInProgressTasks(){
        try{
            const res = await fetch(taskURL+`?status=${tskStatus.in_progress}` , {method:"GET"}).then(res=>res.json());
            return {message:"In progress tasks is Loaded Successfully !" , status:200 , data : res};
            
        }catch(error){
            return {message:`Error happened in getTasks: ${error}` , status:'4xx'};            
        }
    }
}



async function test() {
    let res;
    res = await TaskManagerDirect.addTask("First Task");
    console.log("ADD 1: " ,res);
    res = await TaskManagerDirect.addTask("Second Task");
    console.log("ADD 2: " ,res);
    res = await TaskManagerDirect.addTask("Third and need to be deleted Task");
    console.log("ADD 3: " ,res);
    res= await TaskManagerDirect.getTasks();
    console.log("GET TASKS : " ,res);

    console.log("\n");
    
    res = await TaskManagerDirect.updateTask(0 , "First Task and updated");
    console.log("UPDATE tId 0 : " , res);
    res = await TaskManagerDirect.markInProgressTask(1);
    console.log("MARK IN PROGRESS tId 1 : " , res);
    res = await TaskManagerDirect.markDoneTask(0);
    console.log("MARK DONE tId 0 : " , res);

    res= await TaskManagerDirect.getTasks();
    console.log("GET TASKS : " ,res);

    res= await TaskManagerDirect.getDoneTasks();
    console.log("GET DONE TASKS : " ,res);

    res= await TaskManagerDirect.getTodoTasks();
    console.log("GET TODO TASKS : " ,res);

    res= await TaskManagerDirect.getInProgressTasks();
    console.log("GET IN PROGRESS TASKS : " ,res);

    
    console.log("\n");
    console.log("\n");

    res = await TaskManagerDirect.getTask(2);
    console.log("beforedelete-GetTask tId 2 : " , res);

    res = await TaskManagerDirect.deleteTask(2);
    console.log("DELETE tId 2 : " , res);

    res = await TaskManagerDirect.getTask(2);
    console.log("afterdelete-GetTask tId 2 : " , res);

    

    res= await TaskManagerDirect.getTasks();
    console.log("GET TASKS : " ,res);

    


}
// await test();


export {TaskManagerDirect , tskStatus};