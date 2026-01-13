import { useAuthActions } from "@convex-dev/auth/react"

export function SignIn() {
  const { signIn } = useAuthActions()
  return (
    <button
      type="button"
      onClick={() => void signIn("google")}
    >
      Sign in with Google
    </button>
  )
}
