# Task Tracer

A command-line task tracker built with Node.js. It provides commands to create, inspect, update, delete, and change the status of tasks from the terminal.

The project was inspired by the [roadmap.sh Task Tracker challenge](https://roadmap.sh/projects/task-tracker).

## Features

- Add tasks with a text description.
- List all tasks or filter by status.
- Retrieve a task by its ID.
- Update task descriptions.
- Delete tasks.
- Mark tasks as `todo`, `in-progress`, or `done`.
- Interactive listen mode.
- Colored terminal output and an ASCII-art CLI banner.

## Tech stack

- Node.js (ES modules)
- Commander.js for command parsing
- Inquirer for interactive terminal input
- Chalk, Chalk Animation, Figlet, Gradient String, and Nano Spinner for terminal presentation

## Requirements

- Node.js
- npm
- A JSON Server instance exposing a `/tasks` resource

## Setup

```bash
git clone https://github.com/BarakatNizar/node-CLI-Task-Tracer.git
cd node-CLI-Task-Tracer
npm install
```

Start JSON Server so that the task endpoint is available at `http://localhost:3000/tasks`. If you use another endpoint, update the `taskURL` configuration in `manager.js`.

## Usage

```bash
node index.js add "Prepare project documentation"
node index.js list
node index.js list todo
node index.js list in-progress
node index.js list done
node index.js get-task 1
node index.js update 1 "Review the documentation"
node index.js mark-in-progress 1
node index.js mark-done 1
node index.js delete 1
node index.js listen
```

Run `node index.js --help` to see the available commands.

## Current limitations

- Task persistence depends on the separately running JSON Server.
- The configured API URL must be reachable before task operations can succeed.
- Automated tests are not currently configured.

## Author

[BarakatNizar](https://github.com/BarakatNizar)
