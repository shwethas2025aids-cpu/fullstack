import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import API from "@/services/api"
import { useEffect, useState } from "react"

const Task = () => {

    const [tasks, setTasks] = useState([])

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
    })

    const [editing, setEditing] = useState(false)
    const [editId, setEditId] = useState(null)

    // Fetch all tasks
    const fetchTasks = async () => {
        try {
            const response = await API.get('/tasks')
            setTasks(response.data.data)
        } catch (error) {
            console.log("Error fetching tasks", error)
        }
    }

    useEffect(() => {
        fetchTasks()
    }, [])

    // Create and update task
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            if (editing) {
                await API.put(`/tasks/${editId}`, formData)
                alert('Task updated successfully')
            } else {
                await API.post('/tasks/create', formData)
                alert('Task created successfully')
            }

            await fetchTasks()
            resetForm()

        } catch (error) {
            console.log("Error saving task", error)
            alert("Unable to save task")
        }
    }

    // Reset form
    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            status: 'pending',
            priority: 'medium',
        })

        setEditId(null)
        setEditing(false)
    }

    // Edit task
    const handleEdit = (task) => {
        setFormData({
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority
        })

        setEditId(task._id)
        setEditing(true)
    }

    // Delete task
    const handleDelete = async (id) => {
        try {
            await API.delete(`/tasks/${id}`)
            alert('Task deleted successfully')
            await fetchTasks()
        } catch (error) {
            console.log('Error deleting task', error)
            alert('Unable to delete task')
        }
    }

    return (
        <div className="bg-gray-100 p-6">

            <h1 className="text-3xl font-bold">
                Task management
            </h1>

            <p className="text-gray-500 mt-2">
                Manage daily tasks
            </p>

            <Card>
                <CardHeader>
                    <CardTitle>
                        {editing ? "Edit Task" : "Create Task"}
                    </CardTitle>
                </CardHeader>

                <CardContent>

                    <TaskForm
                        formData={formData}
                        setFormData={setFormData}
                        onSubmit={handleSubmit}
                        editing={editing}
                    />

                    {editing && (
                        <Button
                            variant="outline"
                            className="mt-3"
                            onClick={resetForm}
                        >
                            Cancel Editing
                        </Button>
                    )}

                </CardContent>
            </Card>

            <div className="text-xl font-bold mt-6">

                <h2>All Tasks: {tasks.length}</h2>

                <TaskList
                    tasks={tasks}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </div>

        </div>
    )
}

export default Task
