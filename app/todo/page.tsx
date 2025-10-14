"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, X } from "lucide-react"
import { cn } from "@/lib/utils"

const todos = [
  { id: 1, text: "Meeting with CEO", starred: false, completed: false },
  { id: 2, text: "Pick up kids from school", starred: true, completed: false },
  { id: 3, text: "Shopping with Brother", starred: false, completed: false },
  { id: 4, text: "Review with HR", starred: false, completed: true },
  { id: 5, text: "Going to Dan's School", starred: false, completed: false },
  { id: 6, text: "Check design files", starred: false, completed: false },
  { id: 7, text: "Update file", starred: false, completed: false },
]

export default function TodoPage() {
  const [tasks, setTasks] = useState(todos)

  const toggleStar = (id: number) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, starred: !task.starred } : task)))
  }

  const toggleComplete = (id: number) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const removeTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">To-Do List</h1>
        <Button className="bg-primary hover:bg-primary/90">Add New Task</Button>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="p-6 space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={cn(
                "flex items-center gap-4 rounded-lg bg-muted/50 p-4 transition-colors",
                task.completed && "bg-primary/10",
              )}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(task.id)}
                className="h-4 w-4 rounded border-border"
              />
              <span className={cn("flex-1 text-sm", task.completed && "line-through text-muted-foreground")}>
                {task.text}
              </span>
              <button onClick={() => toggleStar(task.id)} className="text-muted-foreground hover:text-foreground">
                <Star className={cn("h-5 w-5", task.starred && "fill-yellow-400 text-yellow-400")} />
              </button>
              <button onClick={() => removeTask(task.id)} className="text-muted-foreground hover:text-red-400">
                <X className="h-5 w-5" />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
