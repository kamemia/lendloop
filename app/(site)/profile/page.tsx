import { UserProfile } from '@clerk/nextjs'

export default function ProfilePage() {
  return (
    <main className="flex flex-1 justify-center px-4 pb-16 pt-28 bg-white">
      <UserProfile path="/profile" />
    </main>
  )
}