import fs from "fs"
import path from "path"

const file = path.join(process.cwd(), "tasks.json")
const [,, command, ...args] = process.argv

function load() {
  if (!fs.existsSync(file)) return []
  return JSON.parse(fs.readFileSync(file, "utf8"))
}

function save(tasks) {
  fs.writeFileSync(file, JSON.stringify(tasks, null, 2))
}

function add(text) {
  const tasks = load()
  tasks.push({ id: Date.now(), text, done: false })
  save(tasks)
}

function list() {
  load().forEach(t => {
    console.log(`${t.done ? "✓" : " "} ${t.id} ${t.text}`)
  })
}

function complete(id) {
  const tasks = load().map(t =>
    t.id === Number(id) ? { ...t, done: true } : t
  )
  save(tasks)
}

if (command === "add") add(args.join(" "))
if (command === "list") list()
if (command === "done") complete(args[0])
