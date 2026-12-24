import { useState } from "react"

import { Button } from "@workspace/ui/components/button"

export function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Vite app</h1>
          <p>This button comes from the shared @workspace/ui package.</p>
          <Button className="mt-2" onClick={() => setCount(count + 1)}>
            Count is {count}
          </Button>
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
      </div>
    </div>
  )
}
