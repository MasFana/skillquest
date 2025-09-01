import { redirect } from "next/navigation"

export default async function QuestPage() {
    await redirect("/quests/workspace")

    return (
        <div>
            <h1>Quest Page</h1>
        </div>
    )
}