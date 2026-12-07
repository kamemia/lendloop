
"use client"

import { useState } from "react"
import type { FormEvent } from "react"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { toast, Toast } from "@/components/ui/toast"

import { api } from "../../../convex/_generated/api"
import { CATEGORIES, CONDITIONS } from "../../../convex/constants"
import { useMutation } from "convex/react"

export function CreateToolDialog() {
    const createTool = useMutation(api.tools.create)

    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)


    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()

        const form = e.currentTarget
        const data = new FormData(form)

        const name = (data.get("name") as string)?.trim()
        const description = (data.get("description") as string)?.trim()
        const category = data.get("category") as typeof CATEGORIES[number]["value"]
        const condition = data.get("condition") as typeof CONDITIONS[number]["value"]

        if (!name || !description || !category || !condition) {
            toast.add({
                type: "error",
                description: "Please fill out all fields.",
            })
            return
        }

        try {
            setLoading(true)
            await createTool({
                name,
                description,
                category,
                condition,
            })

            form.reset()
            toast.add({
                type: "success",
                description: `${name} listed`,
            })
            setOpen(false)

        } catch (error) {
            console.error("Failed to create listing:", error)
            toast.add({
                type: "error",
                description: "Failed to create listing. Please try again.",
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<Button variant="outline" />}>
                Add Listing
            </DialogTrigger>

            <DialogContent className="sm:max-w-md">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Create Listing</DialogTitle>
                        <DialogDescription>
                            Add a tool to your listings so others can request to borrow it.
                        </DialogDescription>
                    </DialogHeader>

                    <FieldGroup className="my-4">
                        <Field>
                            <Label htmlFor="name">Tool name</Label>
                            <Input
                                id="name"
                                name="name"
                                placeholder="e.g. Cordless drill"
                                required
                            />
                        </Field>

                        <Field>
                            <Label htmlFor="description">Description</Label>
                            <Input
                                id="description"
                                name="description"
                                placeholder="Brand, model, what's included..."
                                required
                            />
                        </Field>

                        <Field>
                            <Label htmlFor="category">Category</Label>
                            <Select name="category" items={CATEGORIES} required>
                                <SelectTrigger id="category">
                                    <SelectValue placeholder="Pick a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {CATEGORIES.map((c) => (
                                        <SelectItem key={c.value} value={c.value}>
                                            {c.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>

                        <Field>
                            <Label htmlFor="condition">Condition</Label>
                            <Select name="condition" items={CONDITIONS} required>
                                <SelectTrigger id="condition">
                                    <SelectValue placeholder="Pick a condition" />
                                </SelectTrigger>

                                <SelectContent>
                                    {CONDITIONS.map((c) => (
                                        <SelectItem key={c.value} value={c.value}>
                                            {c.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>
                    </FieldGroup>

                    <DialogFooter>
                        <DialogClose render={<Button type="button" variant="outline" />}>
                            Cancel
                        </DialogClose>

                        <Button type="submit" disabled={loading}>
                            {loading ? "Creating..." : "Create Listing"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
