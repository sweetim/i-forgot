import {
  Authenticated,
  AuthLoading,
  Unauthenticated,
  useQuery,
} from "convex/react"
import { api } from "../convex/_generated/api"
import { SignIn } from "./SignIn"
import { SignOut } from "./SignOut"

function App() {
  const tasks = useQuery(api.tasks.get)
  console.log(tasks)
  return (
    <div>
      <AuthLoading>
        <p>loading...</p>
      </AuthLoading>
      <Unauthenticated>
        <SignIn />
      </Unauthenticated>
      <Authenticated>
        <SignOut />
        {tasks?.map(({ _id, text }) => (
          <div key={_id}>{text}</div>
        ))}
      </Authenticated>
    </div>
  )
}

export default App
